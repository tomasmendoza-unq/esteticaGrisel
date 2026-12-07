# Spec: Backup Automático Diario de PostgreSQL (Neon) hacia Cloudflare R2

## 1. Objetivo
Implementar un flujo automatizado, periódico y sin intervención manual que genere respaldos lógicos completos (`pg_dump`) de la base de datos de producción en **Neon (PostgreSQL 18)** y los almacene comprimidos (`.sql.gz`) en el bucket de **Cloudflare R2** ya utilizado por el proyecto, incluyendo soporte para ejecución manual bajo demanda y documentación de restauración.

## 2. Arquitectura y Funcionamiento
- **Orquestador:** GitHub Actions (`.github/workflows/backup-db.yml`).
- **Frecuencia:**
  - Ejecución automática diaria mediante `cron` a las **06:00 UTC (03:00 AM ART)**, horario de baja actividad para la clínica.
  - Ejecución manual bajo demanda mediante `workflow_dispatch` desde la pestaña *Actions* de GitHub.
- **Formato del respaldo:**
  - Dump completo en texto SQL plano generado con `pg_dump --no-owner --no-acl --clean --if-exists`, comprimido con `gzip` (`backup_YYYY-MM-DD_HH-MM.sql.gz`).
  - Incluye tanto el esquema (incluida la tabla `flyway_schema_history`) como los datos de pacientes, evaluaciones, sesiones y metadatos de fotos.
  - No copia los archivos binarios de las fotos: ya están almacenados en el bucket de Cloudflare R2.
- **Almacenamiento destino:**
  - Carpeta/prefijo `backups/` dentro del bucket existente en **Cloudflare R2** (usando la API S3 compatible vía AWS CLI).
  - Separado del prefijo donde se guardan las fotos de sesiones para evitar colisiones o borrados accidentales por reglas de ciclo de vida.

## 3. Archivos a crear en el repositorio

### 3.1. Workflow de GitHub Actions (`.github/workflows/backup-db.yml`)
Crear el archivo `.github/workflows/backup-db.yml` con el siguiente contenido:

```yaml
name: Backup Diario Neon PostgreSQL

on:
  schedule:
    - cron: '0 6 * * *'
  workflow_dispatch:

permissions: {}

jobs:
  backup:
    name: Dump Neon DB y subir a Cloudflare R2
    runs-on: ubuntu-latest
    timeout-minutes: 10

    steps:
      - name: Instalar cliente PostgreSQL 18 y AWS CLI
        run: |
          sudo apt-get update
          sudo apt-get install -y postgresql-common awscli
          sudo /usr/share/postgresql-common/pgdg/apt.postgresql.org.sh -y
          sudo apt-get update
          sudo apt-get install -y postgresql-client-18

      - name: Validar secrets requeridos
        env:
          NEON_DATABASE_URL: ${{ secrets.NEON_DATABASE_URL }}
          R2_ACCESS_KEY_ID: ${{ secrets.R2_ACCESS_KEY_ID }}
          R2_SECRET_ACCESS_KEY: ${{ secrets.R2_SECRET_ACCESS_KEY }}
          R2_ENDPOINT: ${{ secrets.R2_ENDPOINT }}
          R2_BUCKET: ${{ secrets.R2_BUCKET }}
        shell: bash
        run: |
          set -euo pipefail
          for var in NEON_DATABASE_URL R2_ACCESS_KEY_ID R2_SECRET_ACCESS_KEY R2_ENDPOINT R2_BUCKET; do
            if [[ -z "${!var}" ]]; then
              echo "::error::Falta configurar el secret $var en GitHub Actions"
              exit 1
            fi
          done

      - name: Generar dump comprimido de Neon
        env:
          DATABASE_URL: ${{ secrets.NEON_DATABASE_URL }}
        shell: bash
        run: |
          set -euo pipefail
          TIMESTAMP=$(date -u +"%Y-%m-%d_%H-%M")
          FILENAME="backup_${TIMESTAMP}.sql.gz"
          echo "BACKUP_FILE=$FILENAME" >> "$GITHUB_ENV"

          pg_dump "$DATABASE_URL" \
            --no-owner \
            --no-acl \
            --clean \
            --if-exists | gzip -9 > "$FILENAME"

          if [[ ! -s "$FILENAME" ]]; then
            echo "::error::El archivo de backup está vacío"
            exit 1
          fi

          gzip -t "$FILENAME"
          echo "Tamaño del backup generado: $(du -h "$FILENAME" | cut -f1)"

      - name: Subir backup a Cloudflare R2
        env:
          AWS_ACCESS_KEY_ID: ${{ secrets.R2_ACCESS_KEY_ID }}
          AWS_SECRET_ACCESS_KEY: ${{ secrets.R2_SECRET_ACCESS_KEY }}
          AWS_DEFAULT_REGION: auto
          R2_ENDPOINT: ${{ secrets.R2_ENDPOINT }}
          R2_BUCKET: ${{ secrets.R2_BUCKET }}
          BACKUP_FILE: ${{ env.BACKUP_FILE }}
        shell: bash
        run: |
          set -euo pipefail
          aws s3 cp "$BACKUP_FILE" "s3://${R2_BUCKET}/backups/${BACKUP_FILE}" \
            --endpoint-url "$R2_ENDPOINT" \
            --only-show-errors
          echo "Backup subido exitosamente a s3://${R2_BUCKET}/backups/${BACKUP_FILE}"

      - name: Limpiar archivo temporal del runner
        if: always()
        shell: bash
        run: rm -f -- backup_*.sql.gz
```

### 3.2. Documentación operativa (`docs/BACKUP_Y_RESTAURACION.md`)
Crear un documento breve en `docs/BACKUP_Y_RESTAURACION.md` con:
1. **Lista de Secrets requeridos en GitHub (`Settings > Secrets and variables > Actions`):**
   - `NEON_DATABASE_URL`: Connection string directa de Neon (recomendado usar el endpoint *direct* sin `-pooler` para `pg_dump`, ej. `postgresql://user:pass@ep-morning-wildflower-bboqxfnb.us-east-1.aws.neon.tech/neondb?sslmode=require`).
   - `R2_ACCESS_KEY_ID`: Access Key ID de Cloudflare R2.
   - `R2_SECRET_ACCESS_KEY`: Secret Access Key de Cloudflare R2.
   - `R2_ENDPOINT`: Endpoint S3 de R2 (`https://<ACCOUNT_ID>.r2.cloudflarestorage.com`).
   - `R2_BUCKET`: Nombre del bucket en Cloudflare R2.
2. **Regla de retención recomendada en Cloudflare R2:**
   - Configurar una *Object Lifecycle Rule* en el bucket de R2 filtrada exclusivamente al prefijo `backups/` para eliminar automáticamente respaldos con antigüedad mayor a **90 días** (sin afectar las fotos guardadas fuera de `backups/`).
3. **Procedimiento paso a paso para restaurar un backup ante emergencia:**
   ```bash
   # 1. Descargar el backup desde R2 (o desde el panel web de Cloudflare R2)
   aws s3 cp s3://<R2_BUCKET>/backups/backup_YYYY-MM-DD_HH-MM.sql.gz . --endpoint-url <R2_ENDPOINT>

   # 2. Restaurar sobre un branch nuevo de Neon o sobre la base destino
   gunzip -c backup_YYYY-MM-DD_HH-MM.sql.gz | psql "<NEON_DATABASE_URL>"
   ```

## 4. Criterios de aceptación y verificación
1. El archivo `.github/workflows/backup-db.yml` tiene sintaxis YAML válida y no expone ninguna credencial en texto plano ni en logs de consola.
2. El script valida que todos los secrets existan y que el archivo `.sql.gz` generado no tenga tamaño cero antes de subirlo.
3. Existe `docs/BACKUP_Y_RESTAURACION.md` con las instrucciones claras de configuración de secrets, política de retención en `backups/` y comando de restauración.
4. Tras configurar los 5 secrets en GitHub y ejecutar manualmente **Run workflow**, el job finaliza en verde y crea el archivo `backups/backup_YYYY-MM-DD_HH-MM.sql.gz` en Cloudflare R2.
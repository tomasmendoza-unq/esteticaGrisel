# Backup y restauración de la base Neon

El workflow de GitHub Actions genera un dump lógico comprimido de PostgreSQL y lo guarda en el prefijo `backups/` del bucket de Cloudflare R2. Se ejecuta diariamente a las 06:00 UTC (03:00 ART) y también puede iniciarse manualmente desde la pestaña **Actions**.

El dump incluye el esquema, `flyway_schema_history`, datos de pacientes, evaluaciones y sesiones, además de los metadatos que referencian las fotos. No copia los archivos de imagen: estos ya permanecen en el bucket R2 fuera del prefijo `backups/`.

## Configuración de GitHub Actions

En **Settings > Secrets and variables > Actions**, crear estos cinco repository secrets:

| Secret | Valor |
| --- | --- |
| `NEON_DATABASE_URL` | Connection string directa de Neon (sin `-pooler`), con SSL habilitado. |
| `R2_ACCESS_KEY_ID` | Access Key ID de Cloudflare R2. |
| `R2_SECRET_ACCESS_KEY` | Secret Access Key de Cloudflare R2. |
| `R2_ENDPOINT` | Endpoint S3 de R2, por ejemplo `https://<ACCOUNT_ID>.r2.cloudflarestorage.com`. |
| `R2_BUCKET` | Nombre del bucket de Cloudflare R2. |

No guardar estos valores en archivos del repositorio ni imprimirlos en logs.

Para un backup manual, abrir **Actions > Backup Diario Neon PostgreSQL > Run workflow** y ejecutar el workflow desde la rama que contiene la configuración publicada.

Los archivos se almacenan con el formato `backups/backup_YYYY-MM-DD_HH-MM.sql.gz`.

## Retención

Configurar en Cloudflare R2 una **Object Lifecycle Rule** filtrada exclusivamente por el prefijo `backups/` para eliminar objetos con más de 90 días. No aplicar esta regla al bucket completo: los objetos de fotos están fuera de ese prefijo.

## Restauración

Restaurar sobre un branch nuevo de Neon o una base aislada. El dump usa `--clean --if-exists`, por lo que puede eliminar objetos existentes en la base destino antes de recrearlos; no restaurar directamente sobre producción sin una decisión explícita.

Requiere AWS CLI y el cliente `psql` de PostgreSQL:

```bash
# Descargar desde R2
aws s3 cp \
  "s3://${R2_BUCKET}/backups/backup_YYYY-MM-DD_HH-MM.sql.gz" \
  . \
  --endpoint-url "$R2_ENDPOINT"

# Comprobar la integridad del archivo comprimido
gzip -t backup_YYYY-MM-DD_HH-MM.sql.gz

# Restaurar en la base o branch destino de Neon
gunzip -c backup_YYYY-MM-DD_HH-MM.sql.gz \
  | psql "$NEON_DATABASE_URL" --set ON_ERROR_STOP=on
```

La restauración de la base no copia ni modifica los archivos de fotos que ya existen en R2.

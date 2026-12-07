# Spec: Configuración de Migraciones Versionadas con Flyway (PostgreSQL / Neon)

## 1. Objetivo

Reemplazar el manejo automático destructivo de esquema (`create-drop` / `update`) por **migraciones versionadas con Flyway** en el backend (`server/`), garantizando que:

1. El esquema existente de producción en Neon quede protegido y se migre sin pérdida de datos, preservando los archivos versionados ya aplicados.

2. Hibernate valide estrictamente la correspondencia entre las entidades JPA y la base de datos (`ddl-auto=validate`).

3. Cualquier cambio futuro de esquema (nuevas columnas, tablas, índices o constraints) se aplique de forma incremental, auditada y segura mediante scripts `V5__...sql` en adelante.

## 2. Verificación de Dependencias (`server/pom.xml`)

* Confirmar que existan las dependencias de Flyway compatibles con Spring Boot 4.2.0 y PostgreSQL:

  * `org.springframework.boot:spring-boot-starter-flyway` para habilitar la autoconfiguración de Flyway en Spring Boot 4.

  * `org.flywaydb:flyway-database-postgresql`

* Verificar que no haya exclusiones que deshabiliten la autoconfiguración de Flyway.

## 3. Estructura de Migraciones (`server/src/main/resources/db/migration/`)

### 3.1. Crear directorio de migraciones

* Crear la ruta `server/src/main/resources/db/migration/`.

### 3.2. Generar la migración inicial `V0__init_schema.sql`

El repositorio ya contiene migraciones `V1`–`V3`. No deben renumerarse ni editarse, porque pueden estar aplicadas en producción y Flyway verifica sus checksums. La migración `V0` crea las tablas de dominio necesarias para una base vacía; luego se ejecutan las migraciones existentes en orden y una migración incremental `V4` que completa el esquema legacy de forma idempotente.

* Inspeccionar todas las entidades `@Entity` actuales en `server/src/main/java/com/estetica/grisel/` (pacientes, evaluaciones cosmetológicas, sesiones y fotos) y escribir el DDL PostgreSQL en `V0__init_schema.sql`:

  * Usar `CREATE TABLE IF NOT EXISTS ...` para todas las tablas, claves primarias (`BIGSERIAL` / `UUID` según corresponda a cada entidad), claves foráneas (`FOREIGN KEY ... ON DELETE ...`), restricciones `NOT NULL` / `UNIQUE` e índices.

  * Verificar que los tipos de datos SQL coincidan exactamente con lo que espera Hibernate 7 (`VARCHAR`, `TEXT`, `BOOLEAN`, `INTEGER`, `BIGINT`, `DATE`, `TIMESTAMP`, etc.) para que `ddl-auto=validate` pase sin diferencias.

  * Si existen secuencias de Hibernate (`*_seq`), declararlas explícitamente (`CREATE SEQUENCE IF NOT EXISTS ...`).

La tabla de fotos se crea con la migración existente `V1__create_sesion_fotos.sql`, después de que `V0` cree `sesiones`.

## 4. Configuración de Spring Boot (`application*.properties` / `.yml`)

### 4.1. Configuración común (`application.properties` o `application.yml`)

```properties
spring.flyway.enabled=true
spring.flyway.locations=classpath:db/migration
spring.flyway.baseline-on-migrate=true
spring.flyway.baseline-version=3
spring.flyway.validate-on-migrate=true
```

> **Nota importante sobre `baseline-on-migrate=true` y `baseline-version=3`:**
> Como el repositorio ya tiene migraciones `V1`–`V3`, una base existente sin historial se baselina en versión `3` y ejecuta `V4`, que completa de forma idempotente las estructuras anteriores. Una base vacía no se baselina: ejecuta `V0` y luego `V1`–`V4`.

### 4.2. Configuración de producción

* La configuración común `application.properties` fija `spring.jpa.hibernate.ddl-auto=validate`; el repo no tiene un archivo `application-prod.properties`.

* No habilitar `create`, `create-drop` o `update` en variables de entorno ni configuración de despliegue. La validación no debe depender de `DDL_AUTO`.

### 4.3. Perfil Desarrollo (`application-dev.properties` o `application-dev.yml`)

* Establecer también `spring.jpa.hibernate.ddl-auto=validate` para detectar en local cualquier discrepancia entre una entidad modificada y los scripts de Flyway antes de subir cambios a producción.
* No incluir credenciales ni URLs de bases remotas en el archivo de perfil. La conexión debe venir de las variables compartidas `DB_URL`, `DB_USER` y `DB_PASSWORD`.
* El archivo local `application-dev.properties` está ignorado por Git para permitir configuración privada; el valor común versionado es `validate`. Los tests conservan `create-drop` únicamente en el perfil `test`, con PostgreSQL Testcontainers.

## 5. Convención para futuras migraciones

* **Nunca modificar** un archivo `V*__*.sql` ya aplicado en producción (Flyway valida checksums y fallará al iniciar si cambia un script histórico).

* Para agregar o modificar columnas/tablas en el futuro:

  1. Crear un nuevo archivo secuencial posterior a las migraciones existentes: `V5__descripcion_corta_en_snake_case.sql`.

  2. Escribir los comandos `ALTER TABLE ...` / `CREATE TABLE ...` correspondientes.

  3. Actualizar la entidad JPA en Java y levantar el backend en local (`dev`) para confirmar que Flyway aplica la nueva versión y Hibernate pasa `validate`.

## 6. Criterios de aceptación y verificación

1. Existe `server/src/main/resources/db/migration/V0__init_schema.sql` con las tablas de dominio y las migraciones existentes completan el esquema de una base vacía hasta el modelo JPA actual.

2. La configuración común y el perfil `dev` usan `spring.jpa.hibernate.ddl-auto=validate`; `create-drop` queda restringido al perfil `test`.

3. Probar en una base vacía (o branch de prueba en Neon): Flyway ejecuta `V0__init_schema.sql` y `V1`–`V4`, y Hibernate inicia sin errores de validación.

4. Probar sobre una base que ya tenía las tablas creadas: Flyway la baselina en versión `3`, aplica la migración idempotente `V4` sin borrar datos existentes y Hibernate pasa `validate` correctamente.

5. Ejecutar `./mvnw test-compile` (y `./mvnw spring-boot:run` en `dev`) verificando arranque limpio sin errores.
# Especificación Técnica — Módulo: Seguimiento Fotográfico (Cloudflare R2 + WebP)

## 1. Propósito y Alcance
Implementar la captura, optimización en formato **WebP**, almacenamiento en **Cloudflare R2** y visualización clínica de fotografías de evolución asociadas a cada sesión de tratamiento (`Sesion`), permitiendo documentar el progreso visual del paciente (antes/durante/después) de forma ágil desde dispositivos móviles o tablets en gabinete.

### Historias de Usuario Cubiertas
* **US-18:** Adjuntar una o más fotografías a una sesión registrada (desde cámara del dispositivo o galería).
* **US-19:** Visualizar la galería de fotos dentro de cada tarjeta del historial cronológico de sesiones.
* **US-20:** Ampliar una fotografía a pantalla completa (Lightbox) con fecha y etiqueta/nota opcional.
* **US-27:** Eliminar una fotografía adjunta a una sesión (eliminando tanto el registro en PostgreSQL como el objeto en Cloudflare R2).

---

## 2. Decisiones de Arquitectura y Diseño Cerradas

1. **Optimización y Conversión a WebP en el Navegador (Client-Side):**
   * Antes de enviar la imagen al backend, el frontend procesa el archivo mediante `<canvas>` nativo:
     * Redimensiona proporcionalmente a un máximo de `1600px` en su lado mayor (suficiente para detalle dermatológico/cosmetológico sin pesar megabytes).
     * Codifica en `image/webp` con calidad `0.82` (`canvas.toBlob(cb, 'image/webp', 0.82)`).
     * Reduce una foto de celular de ~4–8 MB a **~120–250 KB**, garantizando subidas instantáneas incluso con datos móviles y maximizando los 10 GB gratuitos de Cloudflare R2.
2. **Flujo Seguro vía Backend (Sin credenciales R2 en el Frontend):**
   * El frontend envía el archivo `.webp` mediante `multipart/form-data` al backend Spring Boot (`POST /sesiones/{sesionId}/fotos`).
   * El backend valida tipo MIME (`image/webp`, `image/jpeg`, `image/png`), tamaño máximo (`15MB`), sube el objeto al bucket `estetica-grisel-media` usando el SDK oficial `software.amazon.awssdk:s3` y persiste la metadata en PostgreSQL.
3. **Convención de Rutas (Object Keys) en Cloudflare R2:**
   * Formato estructurado y libre de colisiones:
     `pacientes/{pacienteId}/sesiones/{sesionId}/{fotoUuid}.webp`
   * URL pública devuelta al frontend:
     `{cloudflare.r2.public-url}/pacientes/{pacienteId}/sesiones/{sesionId}/{fotoUuid}.webp`
4. **Esquema de Base de Datos (`ddl-auto=validate`):**
   * Dado que `application.properties` utiliza `spring.jpa.hibernate.ddl-auto=${DDL_AUTO:validate}`, debe incluirse el script de migración SQL correspondiente para crear la tabla `sesion_fotos` antes de ejecutar los tests o levantar el servidor.

---

## 3. Especificación Backend (`server/`)

### 3.1. Dependencia Maven (`pom.xml`)
Agregar en `<dependencies>`:
```xml
<dependency>
    <groupId>software.amazon.awssdk</groupId>
    <artifactId>s3</artifactId>
    <version>2.31.18</version>
</dependency>
```

### 3.2. Configuración (`application.properties` & `R2Config.java`)
Propiedades requeridas en `application.properties`:
```properties
spring.servlet.multipart.max-file-size=15MB
spring.servlet.multipart.max-request-size=30MB

cloudflare.r2.account-id=${R2_ACCOUNT_ID}
cloudflare.r2.access-key-id=${R2_ACCESS_KEY_ID}
cloudflare.r2.secret-access-key=${R2_SECRET_ACCESS_KEY}
cloudflare.r2.bucket-name=${R2_BUCKET_NAME:estetica-grisel-media}
cloudflare.r2.public-url=${R2_PUBLIC_URL}
```

Bean `S3Client` en `com.estetica.grisel.config.R2Config`:
* Endpoint override: `URI.create("https://" + accountId + ".r2.cloudflarestorage.com")`
* Region: `Region.of("auto")`
* Credentials: `StaticCredentialsProvider.create(AwsBasicCredentials.create(accessKeyId, secretAccessKey))`
* ServiceConfiguration: `S3Configuration.builder().pathStyleAccessEnabled(true).build()`

### 3.3. Estructura de Paquetes (`com.estetica.grisel.features.sesiones` o `com.estetica.grisel.features.fotos`)
Siguiendo Vertical Slice / Package-by-Feature:
```text
com.estetica.grisel.features.sesiones/
├── domain/
│   ├── Sesion.java              (agregar relación @OneToMany(mappedBy = "sesion", cascade = CascadeType.ALL, orphanRemoval = true) List<SesionFoto> fotos)
│   └── SesionFoto.java
├── dto/
│   └── response/
│       ├── SesionFotoResponseDTO.java
│       └── SesionResponseDTO.java (incluir List<SesionFotoResponseDTO> fotos)
├── storage/
│   ├── MediaStorageService.java
│   └── CloudflareR2StorageService.java
├── persistence/
│   └── SesionFotoRepository.java
├── service/
│   └── SesionFotoServiceImpl.java
└── controller/
    └── SesionFotoController.java
```

### 3.4. Entidad `SesionFoto` y Migración SQL
Tabla `sesion_fotos`:
* `id`: `UUID` (PK, generado automáticamente)
* `sesion`: `@ManyToOne(fetch = FetchType.LAZY, optional = false)` -> `Sesion` (`@JoinColumn(name = "sesion_id", nullable = false)`)
* `object_key`: `VARCHAR(500)` (`nullable = false`, ruta interna en R2 para poder eliminar el objeto)
* `url`: `VARCHAR(700)` (`nullable = false`, URL pública completa `https://pub-....r2.dev/...`)
* `etiqueta`: `VARCHAR(100)` (`nullable = true`, ej. `"Antes"`, `"Después"`, `"Zona frente"`)
* `orden`: `INTEGER` (`nullable = false`, default `0`)
* `created_at`: `TIMESTAMP` (`nullable = false`)

### 3.5. Contratos REST (bajo `context-path=/api/v1`)

1. **Subir Fotografía a una Sesión (`POST /api/v1/sesiones/{sesionId}/fotos`)**
   * **Consumes:** `multipart/form-data`
   * **Params:**
     * `file` (`MultipartFile`, obligatorio): Imagen en formato `image/webp`, `image/jpeg` o `image/png`.
     * `etiqueta` (`String`, opcional): Ej. `"Antes"`, `"Después"`, `"Detalle"`. Se aplica `@BlankToNull` / trim.
   * **Validaciones:**
     * Si `sesionId` no existe -> `404 Not Found` (`ResourceNotFoundException`).
     * Si `file == null || file.isEmpty()` -> `400 Bad Request`.
     * Si `contentType` no empieza por `image/` -> `400 Bad Request` (`"El archivo debe ser una imagen válida"`).
     * Límite recomendado por sesión: máximo `10` fotos por sesión (`400 Bad Request` si se excede).
   * **Response (`201 Created` — `SesionFotoResponseDTO`):**
     ```json
     {
       "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
       "url": "https://pub-xxxxxxxxxxxxxxxx.r2.dev/pacientes/b37c8eea-.../sesiones/a1b2c3d4-.../f47ac10b.webp",
       "etiqueta": "Antes",
       "createdAt": "2026-12-01T17:15:00"
     }
     ```

2. **Eliminar Fotografía (`DELETE /api/v1/sesiones/{sesionId}/fotos/{fotoId}`)** *(US-27)*
   * **Comportamiento:**
     * Verifica que la foto exista y pertenezca a `sesionId` (`404 Not Found` si no).
     * Elimina el objeto en Cloudflare R2 mediante `DeleteObjectRequest` usando `foto.getObjectKey()`.
     * Elimina el registro en PostgreSQL (`sesionFotoRepository.delete(foto)`).
   * **Response:** `204 No Content`.

3. **Integración en `GET /api/v1/pacientes/{pacienteId}/sesiones`:**
   * Cada `SesionResponseDTO` debe incluir `List<SesionFotoResponseDTO> fotos` ordenada por `orden ASC, createdAt ASC` (evitando problema N+1 mediante `@EntityGraph` o `JOIN FETCH`).

### 3.6. Tests de Integración (`SesionFotoControllerTest` / `SesionFotoServiceTest`)
* Usar `@MockitoBean` para `MediaStorageService` en los tests de integración con Testcontainers PostgreSQL (evitando llamadas reales a Cloudflare R2 durante `mvn test`).
* Verificar:
  1. Subida exitosa de imagen válida (`201 Created`), persistencia en BD y retorno de `fotos` dentro del historial de sesiones.
  2. Rechazo de archivo vacío o MIME inválido (`400 Bad Request`).
  3. Rechazo cuando `sesionId` no existe (`404 Not Found`).
  4. Eliminación exitosa (`204 No Content`) verificando invocación a `mediaStorageService.delete(objectKey)` y borrado en PostgreSQL.

---

## 4. Especificación Frontend (`client/`)

### 4.1. Utilidad de Optimización WebP (`client/src/shared/utils/image-to-webp.ts`)
Crear función pura `convertImageToWebP(file: File, options?: { maxDimension?: number; quality?: number }): Promise<File>`:
* Defaults: `maxDimension = 1600`, `quality = 0.82`.
* Carga `file` en un `HTMLImageElement` vía `URL.createObjectURL(file)`.
* Calcula escala proporcional si `width > maxDimension || height > maxDimension`.
* Dibuja en `<canvas>` y exporta con `canvas.toBlob(..., 'image/webp', quality)`.
* Devuelve un nuevo `File([blob], originalNameWithoutExt + '.webp', { type: 'image/webp' })` y libera el `ObjectURL` con `URL.revokeObjectURL`.

### 4.2. Ajuste en `http-client.ts`
* Asegurar que cuando el cuerpo de una petición sea `instanceof FormData`, el cliente HTTP **no** sobrescriba el header `Content-Type: application/json`, permitiendo que el navegador genere automáticamente `multipart/form-data; boundary=...`.

### 4.3. Slices por Caso de Uso (`client/src/features/`)
1. **`upload-sesion-foto/`:**
   * `services/upload-sesion-foto.service.ts`: Convierte la imagen con `convertImageToWebP(file)`, arma `FormData` (`file`, `etiqueta` opcional) y llama a `POST /sesiones/${sesionId}/fotos`.
   * `hooks/use-upload-sesion-foto.ts`: Maneja estado de carga (`isUploading`, progreso/spinner), notificaciones Mantine e invalidación de la query de sesiones del paciente.
   * `components/UploadSesionFotoButton.tsx`: Botón táctil compacto dentro de cada tarjeta de sesión (`+ Agregar foto`) con selector opcional rápido de etiqueta (`Antes` / `Después` / `Sin etiqueta`) y `<input type="file" accept="image/*" multiple />` (habilitando acceso directo a cámara y galería en móviles/tablets).
2. **`delete-sesion-foto/`:**
   * `services/delete-sesion-foto.service.ts` (`DELETE /sesiones/${sesionId}/fotos/${fotoId}`).
   * `hooks/use-delete-sesion-foto.ts` con confirmación táctil antes de borrar.
3. **Actualización en `get-sesiones-paciente/`:**
   * Actualizar `Sesion` y `SesionApiResponse` para mapear `fotos: SesionFoto[]`.
   * Crear `components/SesionFotosGallery.tsx`:
     * Grilla compacta de miniaturas cuadradas (`80x80px` en móvil, `96x96px` en tablet/desktop) con `object-fit: cover`, bordes redondeados y badge opcional (`Antes` / `Después`).
     * Al tocar una miniatura, abre un **Modal Lightbox** (`size="xl"` / full-screen en móvil) con la foto ampliada, navegación anterior/siguiente entre las fotos de esa sesión y botón para eliminarla.

---

## 5. Criterios de Aceptación
1. Al seleccionar una foto desde un celular o PC en una sesión, se convierte automáticamente a `.webp` antes de enviarse al servidor y aparece en la galería de esa sesión en menos de 2 segundos.
2. El archivo queda almacenado en el bucket `estetica-grisel-media` bajo `pacientes/{pacienteId}/sesiones/{sesionId}/{uuid}.webp` con `Content-Type: image/webp`.
3. Al recargar la página del paciente, las fotos persisten y se visualizan sin errores de CORS ni enlaces rotos.
4. Al eliminar una foto desde el visor, desaparece tanto de la UI/PostgreSQL como del bucket de Cloudflare R2.
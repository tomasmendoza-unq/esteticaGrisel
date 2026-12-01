# Especificación Técnica — Módulo: Bitácora de Sesiones

## 1. Propósito y Alcance

Digitalizar la bitácora clínica de atención en gabinete asociada a cada paciente registrado (`HC-01`), permitiendo documentar cada sesión de tratamiento sin restricciones de espacio de texto y consultar el historial cronológico completo desde dispositivos móviles o tablets.

### Historias de Usuario Cubiertas (Atómicas)

* **US-15:** Registrar los procedimientos realizados en una sesión.
* **US-16:** Registrar los productos aplicados en gabinete durante una sesión.
* **US-17:** Registrar las sugerencias de rutina domiciliaria para el paciente.
* **US-18:** Listar el historial cronológico de sesiones dentro de la ficha del paciente.
* **US-26:** Editar el registro de una sesión previa *(Release 2 — opcional en esta iteración o siguiente corte)*.

*(Nota de alcance: La captura y almacenamiento de fotografías WebP en Cloudflare R2 corresponde al siguiente módulo del USM y se vinculará mediante `sesionId` a esta entidad).*

---

## 2. Decisiones de Diseño Cerradas

1. **Cardinalidad y Ordenamiento (`1:N` con Paciente):**
   * Un paciente tiene una colección cronológica de sesiones (`@ManyToOne(fetch = FetchType.LAZY, optional = false)` hacia `Paciente`).
   * El listado en la ficha del paciente (`PacienteDetailPage`) se ordena de forma descendente por fecha de sesión y creación (`fechaSesion DESC, id DESC`) para mostrar primero la última atención realizada.
2. **Campos de Texto Amplio (`TEXT`) + Estructuración Práctica:**
   * Cumpliendo con la memoria descriptiva del presupuesto (*"Historial de Sesiones con campo amplio: Registro ilimitado de observaciones, procedimientos realizados, productos aplicados en gabinete y sugerencias de cosmética domiciliaria"*), los bloques clínicos se persisten como columnas `TEXT` sin límite artificial de caracteres, permitiendo redacción clínica detallada y rápida en gabinete.
   * `productosAplicados` y `sugerenciasDomiciliarias` son opcionales (una sesión de diagnóstico o aparatología pura puede no llevar producto tópico o nueva indicación domiciliaria), mientras que `procedimientosRealizados` es obligatorio.
3. **Prevención de Desbordamiento Visual:**
   * Todos los bloques de visualización de texto largo en el frontend deben incluir `style={{ overflowWrap: 'anywhere' }}` para garantizar que cadenas largas o sin espacios no rompan el layout en pantallas móviles.

---

## 3. Especificación Backend (`server/`)

### 3.1. Estructura de Paquetes (`com.estetica.grisel.features.sesiones`)

```text
com.estetica.grisel.features.sesiones/
├── contracts/
│   └── SesionDataService.java
├── controller/
│   └── SesionController.java
├── domain/
│   └── Sesion.java
├── dto/
│   ├── request/
│   │   └── SesionRequestDTO.java
│   └── response/
│       └── SesionResponseDTO.java
├── persistence/
│   ├── SesionDAOSQL.java
│   └── SesionRepository.java
└── service/
    └── SesionServiceImpl.java
```

### 3.2. Entidad `Sesion`

Extiende `BaseEntity` (`id` UUID o Long según `BaseEntity` del proyecto, `createdAt`, `updatedAt`):

* `paciente`: `@ManyToOne(fetch = FetchType.LAZY, optional = false)` -> `Paciente` (`@JoinColumn(name = "paciente_id", nullable = false)`)
* `fechaSesion`: `LocalDate` (`@Column(name = "fecha_sesion", nullable = false)`)
* `procedimientosRealizados`: `String` (`@Column(name = "procedimientos_realizados", columnDefinition = "TEXT", nullable = false)`)
* `productosAplicados`: `String` (`@Column(name = "productos_aplicados", columnDefinition = "TEXT")`, nullable)
* `sugerenciasDomiciliarias`: `String` (`@Column(name = "sugerencias_domiciliarias", columnDefinition = "TEXT")`, nullable)
* `observaciones`: `String` (`@Column(name = "observaciones", columnDefinition = "TEXT")`, nullable)

### 3.3. Contratos REST (`/api/v1/pacientes/{pacienteId}/sesiones`)

1. **Registrar Nueva Sesión (`POST /api/v1/pacientes/{pacienteId}/sesiones`)**
   * **Request Body (`SesionRequestDTO`):**
     ```json
     {
       "fechaSesion": "2026-12-01",
       "procedimientosRealizados": "Higiene profunda con punta de diamante, extracción de comedones y máscara descongestiva de manzanilla.",
       "productosAplicados": "Gel de limpieza suave, tónico descongestivo, sérum de ácido hialurónico al 2%.",
       "sugerenciasDomiciliarias": "Limpieza mañana y noche con emulsión suave, hidratante con niacinamida y protector solar FPS 50+ cada 3 horas.",
       "observaciones": "Buena tolerancia cutánea. Próximo control en 21 días."
     }
     ```
   * **Validaciones:**
     * `procedimientosRealizados`: `@NotBlank(message = "Los procedimientos realizados son obligatorios")` + `@BlankToNull`.
     * `productosAplicados`, `sugerenciasDomiciliarias`, `observaciones`: `@BlankToNull`.
     * `fechaSesion`: `@PastOrPresent(message = "La fecha de la sesión no puede ser futura")`. Si viene `null`, el servicio asigna `LocalDate.now()`.
     * Si `pacienteId` no existe -> lanza `ResourceNotFoundException` (`404 Not Found`).
   * **Response (`201 Created` — `SesionResponseDTO`):**
     ```json
     {
       "id": "a1b2c3d4-...",
       "pacienteId": "b37c8eea-...",
       "fechaSesion": "2026-12-01",
       "procedimientosRealizados": "Higiene profunda con punta de diamante, extracción de comedones y máscara descongestiva de manzanilla.",
       "productosAplicados": "Gel de limpieza suave, tónico descongestivo, sérum de ácido hialurónico al 2%.",
       "sugerenciasDomiciliarias": "Limpieza mañana y noche con emulsión suave, hidratante con niacinamida y protector solar FPS 50+ cada 3 horas.",
       "observaciones": "Buena tolerancia cutánea. Próximo control en 21 días."
     }
     ```

2. **Listar Historial Cronológico de Sesiones (`GET /api/v1/pacientes/{pacienteId}/sesiones`)**
   * **Comportamiento:** Devuelve `List<SesionResponseDTO>` ordenada por `fechaSesion DESC, createdAt DESC`.
   * Si el paciente no tiene sesiones registradas, devuelve `200 OK` con lista vacía `[]`.
   * Si `pacienteId` no existe, devuelve `404 Not Found`.

3. **Actualizar Sesión Existente (`PUT /api/v1/pacientes/{pacienteId}/sesiones/{sesionId}`)** *(US-26)*
   * **Comportamiento:** Valida que existan tanto el paciente como la sesión perteneciente a ese paciente, actualiza los campos con las mismas reglas que `POST` y retorna `200 OK` con `SesionResponseDTO`.

### 3.4. Tests de Integración (`SesionServiceTest`)

Extender `BaseIntegrationTest` (`ContainerPostgresql`):
1. Registrar sesión completa asociada a un paciente existente (`201 Created`) y verificar persistencia de textos largos sin truncamiento.
2. Registrar sesión solo con `procedimientosRealizados` (campos opcionales en blanco/null) verificando que `@BlankToNull` los normalice a `null`.
3. Listar sesiones de un paciente verificando orden cronológico descendente (`fechaSesion DESC`).
4. Lanzar `ResourceNotFoundException` (`404`) cuando `pacienteId` no existe.
5. Rechazar payload con `procedimientosRealizados` vacío (`400 Bad Request`) o `fechaSesion` futura (`400 Bad Request`).
6. Editar una sesión existente (`200 OK`) y verificar persistencia de los cambios.

---

## 4. Especificación Frontend (`client/`)

### 4.1. Slices por Caso de Uso (`client/src/features/`)

1. **`add-sesion/`:**
   * `adapters/api-contract.ts` (`CreateSesionApiRequest`, `SesionApiResponse`)
   * `adapters/request/sesion.request.ts` (`toCreateSesionApiRequest`)
   * `types/sesion-form.types.ts` (`SesionFormValues`)
   * `services/add-sesion.service.ts`
   * `hooks/use-add-sesion.ts`
   * `components/ModalCreateSesion.tsx`
2. **`get-sesiones-paciente/`:**
   * `adapters/api-contract.ts` (`SesionApiResponse`)
   * `adapters/response/sesion.adapter.ts` (`toSesionDomain`, `toSesionList`)
   * `domain/sesion.ts` (`Sesion`)
   * `services/get-sesiones.service.ts`
   * `hooks/use-get-sesiones.ts`
   * `components/SesionesHistorialCard.tsx` (integrado en `PacienteDetailPage.tsx` debajo de `FC-01`)
3. **`edit-sesion/`** *(US-26)*:
   * `adapters/request/edit-sesion.request.ts`
   * `services/edit-sesion.service.ts`
   * `hooks/use-edit-sesion.ts`
   * `components/ModalEditSesion.tsx`

### 4.2. Reglas de Interfaz Táctil (Mobile / Tablet First)

* **Tarjeta en `PacienteDetailPage.tsx` (`SesionesHistorialCard.tsx`):**
  * Ubicada debajo de la sección `Evaluación cosmetológica (FC-01)`.
  * Header con título *"Historial de Sesiones"*, badge contador (ej. `3 sesiones`) y botón táctil rosa **`+ Nueva sesión`**.
  * **Estado vacío:** Mensaje claro *"Todavía no hay sesiones registradas para este paciente"* con botón directo para registrar la primera.
  * **Tarjetas cronológicas (Timeline / Stack):** Cada sesión muestra:
    * Cabecera con fecha (`DD/MM/YYYY`), badge *"Última sesión"* en la más reciente y botón sutil de edición (`Editar`).
    * Bloques bien diferenciados para:
      1. **Procedimientos realizados** (destacado).
      2. **Productos aplicados en gabinete** (si tiene contenido).
      3. **Sugerencias de rutina domiciliaria** (resaltado con estilo suave para facilitar lectura/copiado al paciente).
      4. **Observaciones** (si tiene contenido).
    * Aplicar `style={{ overflowWrap: 'anywhere' }}` en todos los textos renderizados.
    * Espacio reservado o estructura preparada en la tarjeta de sesión para acoplar la galería de fotos en el siguiente módulo.

* **Modal de Carga / Edición (`ModalCreateSesion.tsx` / `ModalEditSesion.tsx`):**
  * `size="lg"`, responsive en móvil/tablet.
  * `DateInput` para `fechaSesion` (valor por defecto: hoy, `maxDate={new Date()}`).
  * `Textarea` con `autosize minRows={3}` para `procedimientosRealizados` (obligatorio).
  * `Textarea` con `autosize minRows={2}` para `productosAplicados`.
  * `Textarea` con `autosize minRows={2}` para `sugerenciasDomiciliarias`.
  * `Textarea` con `autosize minRows={2}` para `observaciones`.
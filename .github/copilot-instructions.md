# Arquitectura y Convenciones — Estética Grisel

Sistema web de gestión cosmetológica y clínica (mobile/tablet first para uso en gabinete).
Mantiene paridad estricta 1:1 entre los contratos de datos de `server/` (Spring Boot) y `client/` (React + TypeScript).

---

## 1. Estructura General del Repositorio

- `server/`: Backend en Java 21 + Spring Boot + PostgreSQL (JPA / JSONB).
- `client/`: Frontend en React + TypeScript + Vite + Mantine UI (`@mantine/core`, `@mantine/form`, `@mantine/dates`).

---

## 2. Arquitectura Backend (`server/`)

Organización por **Package-by-Feature** bajo `com.estetica.grisel`:

```text
com.estetica.grisel
├── core/
│   ├── config/          # Configuración de seguridad, CORS y beans globales
│   └── exception/       # Excepciones de dominio (BusinessConflictException, ResourceNotFoundException) y GlobalExceptionHandler
├── shared/
│   ├── annotations/     # Anotaciones custom de sanitización/validación (@BlankToNull, @WhatsappUrl)
│   └── domain/          # BaseEntity (id, timestamps, auditoría)
└── features/<modulo>/
    ├── annotations/     # Validaciones específicas del dominio (ej. @FormatDNI)
    ├── contracts/       # Interfaces de persistencia/servicio (ej. PacienteDataService)
    ├── controller/      # Controladores REST (@RestController)
    ├── domain/          # Entidades JPA y Value Objects / Java records embebidos como JSONB
    ├── dto/
    │   ├── request/     # DTOs de entrada con Jakarta Validation + anotaciones custom
    │   └── response/    # DTOs de salida inmutables (Java records)
    ├── persistence/     # Implementación de acceso a datos (DAO / Repository)
    └── service/         # Lógica de negocio (*ServiceImpl)
```

### Reglas del Backend
1. **DTOs de salida inmutables:** Usar `record` de Java para `ResponseDTO` y estructuras embebidas JSONB (como `AnamnesisData`).
2. **Sanitización declarativa en entrada:** Aplicar `@BlankToNull`, `@FormatDNI` y `@WhatsappUrl` en `RequestDTO` en lugar de limpiar strings manualmente en servicios o controladores.
3. **JSONB para subdocumentos estructurados:** Ficha clínica/cosmetológica compleja se persiste con `@JdbcTypeCode(SqlTypes.JSON)` mapeada a un `record` tipado.
4. **Testing:** Toda nueva feature debe incluir tests de integración extendiendo `BaseIntegrationTest` con Testcontainers (`ContainerPostgresql`) y fixtures en `shared/impl/`.

---

## 3. Arquitectura Frontend (`client/`)

Organización por **Vertical Slice Architecture** bajo `client/src/`:

```text
src/
├── app/
│   ├── layout/          # MainLayout (navegación responsive móvil/tablet)
│   └── router/          # AppRouter y definición central de rutas
├── core/
│   ├── routes/          # Hooks y utilidades de enrutamiento
│   └── server/
│       ├── http-client.ts       # Instancia centralizada de Axios/HTTP con interceptores
│       └── urls/<modulo>.ts     # Constantes de endpoints REST
├── features/<caso-de-uso>/      # Un slice por operación (ej. get-pacientes, add-paciente, edit-paciente, delete-paciente, get-paciente-by-id)
│   ├── adapters/
│   │   ├── api-contract.ts      # Interfaces exactas del payload JSON del backend (*ApiRequest, *ApiResponse)
│   │   ├── request/             # Transformadores FormValues -> ApiRequest
│   │   └── response/            # Transformadores ApiResponse -> Modelo de Dominio
│   ├── components/              # Componentes UI específicos del caso de uso (Mantine)
│   ├── domain/                  # Tipos e interfaces puros del dominio frontend
│   ├── hooks/                   # Custom hooks de estado y llamadas asíncronas (use-*)
│   ├── pages/                   # Páginas completas del slice (si aplica)
│   ├── services/                # Llamadas HTTP puras usando core/server/http-client.ts
│   └── types/                   # Tipos de formularios (*-form.types.ts)
└── views/                       # Páginas contenedoras que ensamblan los slices
```

### Reglas del Frontend
1. **Aislamiento de slices:** Un slice en `features/<caso-de-uso>/` nunca acopla sus componentes directamente al JSON crudo de la API. Todo dato pasa obligatoriamente por `adapters/` (`api-contract.ts` + funciones `to*`).
2. **Separación de responsabilidades:**
   - `services/`: solo ejecuta peticiones vía `http-client.ts` y delega el mapeo al adapter.
   - `hooks/`: maneja estado de carga, errores y mutaciones; los componentes UI no llaman a `services/` directamente.
   - `components/`: UI declarativa con Mantine (`Modal`, `TagsInput`, `Switch`, `DateInput`, `TextInput`, `Textarea`).
3. **Estilo de código:**
   - Código limpio y modular, **sin comentarios inline** innecesarios.
   - Usar `import type` para importaciones exclusivas de tipos TypeScript.
   - Respetar el naming existente del dominio (ej. entidad `Pacient` en listado).
4. **Mobile-First / Tablet:** Todos los formularios, grillas (`Grid.Col span={{ base: 12, sm: 6 }}`) y botones de acción deben ser cómodos para uso táctil en gabinete.

---

## 4. Contrato Activo: Módulo `pacientes` (`HC-01`)

- **Request (`PacienteRequestDTO` <-> `CreatePacienteApiRequest` / `UpdatePacienteApiRequest`):**
  - `nombre`, `apellido`, `dni`, `telefono`, `fechaNacimiento` (`YYYY-MM-DD`), `email`, `ocupacion?`, `profesionalTratante?`
  - `anamnesis`:
    - `antecedentesMedicos: string[]`
    - `tomaMedicacion: boolean`
    - `detalleMedicacion?: string`
    - `alergias: string[]`
    - `detalleAlergias?: string`
    - `embarazoOLactancia: boolean`
    - `usaMarcapasosOProtesisMetalicas: boolean`
    - `observacionesGenerales?: string`
- **Response (`PacienteResponseDTO` <-> `PacienteListApiDto` / `PacienteDetailApiDto`):**
  - `id: number`, `nombreApellido: string`, `dni: string`, `telefono: string`, `whatsappUrl: string`, `fechaNacimiento: string`, `edad: number`, `email: string`, `ocupacion?: string`, `profesionalTratante?: string`, `anamnesis?: AnamnesisResponseDTO | null`

---

## 5. Alcance del MVP Actual

El desarrollo actual se acota estrictamente a:
1. Gestión de Pacientes y Anamnesis (`HC-01`)
2. Evaluación Cosmetológica Estructurada (`FC-01`: Fitzpatrick, Glogau, biotipo, alteración, flacidez, mapa de zonas)
3. Bitácora de Sesiones (procedimientos, productos aplicados, rutina domiciliaria)
4. Seguimiento Fotográfico en la nube (captura desde cámara móvil, optimización a WebP, almacenamiento en Cloudflare R2)
5. Enlace directo a WhatsApp con mensaje preconfigurado y UX 100% móvil/tablet

*(No sugerir ni generar módulos fuera de alcance como pasarelas de pago, turnos/agenda o apps nativas salvo pedido explícito).*
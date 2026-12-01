# Especificación Técnica — Módulo FC-01: Evaluación Cosmetológica Estructurada

## 1. Propósito y Alcance
Digitalizar la **Ficha Cosmetológica (FC-01)** asociada a cada paciente registrado en el sistema (`HC-01`), permitiendo documentar el diagnóstico cutáneo y las zonas a tratar desde dispositivos móviles o tablets en gabinete.

### Historias de Usuario Cubiertas (Atómicas)
* **US-08:** Registrar el fototipo cutáneo según escala Fitzpatrick.
* **US-09:** Registrar el nivel de fotoenvejecimiento según escala de Glogau.
* **US-10:** Registrar el biotipo cutáneo del paciente.
* **US-11:** Registrar el grado de alteración cutánea.
* **US-12:** Registrar el grado de flacidez.
* **US-13:** Marcar las zonas a tratar sobre el mapa de zonas.
* **US-24:** Consultar la evaluación cosmetológica (`FC-01`) dentro de la ficha del paciente.

---

## 2. Decisiones de Diseño Cerradas

1. **Cardinalidad e Historial (`1:N` con Paciente):**
   * Un paciente puede tener **múltiples evaluaciones cosmetológicas** registradas a lo largo del tiempo (para evidenciar evolución clínica entre el diagnóstico inicial y reevaluaciones posteriores).
   * En la vista de detalle del paciente (`PacienteDetailPage`), se destaca automáticamente la **evaluación más reciente (vigente)** y se permite desplegar el historial de evaluaciones anteriores ordenadas cronológicamente (`fechaEvaluacion DESC`).
2. **Representación del Mapa de Zonas a Tratar:**
   * Se implementa como una **selección táctil estructurada por grupos anatómicos** (Facial y Corporal) mediante chips seleccionables (`Chip.Group` de Mantine) respaldada por una lista tipada de zonas (`List<ZonaTratamiento>`), evitando coordenadas libres difíciles de operar en pantallas táctiles pequeñas y garantizando consultas/filtros consistentes.
3. **Estrategia de Persistencia:**
   * Entidad JPA propia `EvaluacionCosmetologica` (extendiendo `BaseEntity`) con relación `@ManyToOne(fetch = FetchType.LAZY)` hacia `Paciente`, almacenando `zonasATratar` como columna `JSONB` (`@JdbcTypeCode(SqlTypes.JSON)`) y las escalas clínicas como columnas tipadas (`@Enumerated(EnumType.STRING)`).

---

## 3. Catálogos y Dominio Clínico

### 3.1. Escala de Fototipo de Fitzpatrick (`FototipoFitzpatrick`)
* `TIPO_I`: Tipo I — Piel muy clara, siempre se quema, nunca se broncea.
* `TIPO_II`: Tipo II — Piel clara, se quema fácilmente, se broncea mínimamente.
* `TIPO_III`: Tipo III — Piel intermedia, se quema moderadamente, se broncea gradualmente.
* `TIPO_IV`: Tipo IV — Piel mate/oliva, se quema mínimamente, se broncea con facilidad.
* `TIPO_V`: Tipo V — Piel morena, rara vez se quema, se broncea intensamente.
* `TIPO_VI`: Tipo VI — Piel oscura/negra, nunca se quema.

### 3.2. Escala de Fotoenvejecimiento de Glogau (`EscalaGlogau`)
* `GRADO_I`: Grado I (Leve) — Sin arrugas, cambios pigmentarios mínimos (20–30 años).
* `GRADO_II`: Grado II (Moderado) — Arrugas dinámicas al gesticular, lentigos seniles incipientes (30–40 años).
* `GRADO_III`: Grado III (Avanzado) — Arrugas visibles en reposo, discromías y telangiectasias (50+ años).
* `GRADO_IV`: Grado IV (Severo) — Arrugas generalizadas en reposo, piel amarillenta/engrosada (60+ años).

### 3.3. Biotipo Cutáneo (`BiotipoCutaneo`)
* `EUDERMICA`: Normal / Eudérmica
* `SECA_ALIPICA`: Seca Alípica
* `SECA_DESHIDRATADA`: Seca Deshidratada
* `GRASA_SEBORREICA`: Grasa Seborreica
* `GRASA_DESHIDRATADA`: Grasa Deshidratada
* `GRASA_ASFICTICA`: Grasa Asfíctica
* `MIXTA`: Mixta
* `SENSIBLE`: Sensible / Reactiva

### 3.4. Grado de Alteración Cutánea (`GradoAlteracion`)
* `SIN_ALTERACION`: Sin alteración relevante
* `LEVE`: Leve
* `MODERADO`: Moderado
* `SEVERO`: Severo

### 3.5. Grado de Flacidez (`GradoFlacidez`)
* `SIN_FLACIDEZ`: Sin flacidez
* `LEVE`: Leve
* `MODERADA`: Moderada
* `SEVERA`: Severa

### 3.6. Mapa de Zonas a Tratar (`ZonaTratamiento`)
* **Zonas Faciales:**
  * `FRENTE` (Frente)
  * `ENTRECEJO` (Entrecejo)
  * `CONTORNO_OJOS` (Contorno de ojos)
  * `POMULOS_MEJILLAS` (Pómulos y mejillas)
  * `NARIZ` (Nariz)
  * `SURCO_NASOGENIANO` (Surco nasogeniano)
  * `LABIOS_PERIBUCAL` (Labios y zona peribucal)
  * `MENTON_OVALO` (Mentón y óvalo facial)
  * `CUELLO` (Cuello)
  * `ESCOTE` (Escote)
* **Zonas Corporales:**
  * `BRAZOS` (Brazos)
  * `ABDOMEN` (Abdomen)
  * `FLANCOS` (Flancos)
  * `ESPALDA` (Espalda)
  * `GLUTEOS` (Glúteos)
  * `PIERNAS_MUSLOS` (Piernas y muslos)

---

## 4. Especificación Backend (`server/`)

### 4.1. Estructura de Paquetes (`com.estetica.grisel.features.evaluaciones`)
```text
com.estetica.grisel.features.evaluaciones/
├── contracts/
│   └── EvaluacionDataService.java
├── controller/
│   └── EvaluacionController.java
├── domain/
│   ├── EvaluacionCosmetologica.java
│   ├── FototipoFitzpatrick.java
│   ├── EscalaGlogau.java
│   ├── BiotipoCutaneo.java
│   ├── GradoAlteracion.java
│   ├── GradoFlacidez.java
│   └── ZonaTratamiento.java
├── dto/
│   ├── request/
│   │   └── EvaluacionRequestDTO.java
│   └── response/
│       └── EvaluacionResponseDTO.java
├── persistence/
│   └── EvaluacionDAOSQL.java
└── service/
    └── EvaluacionServiceImpl.java
```

### 4.2. Entidad `EvaluacionCosmetologica`
Extiende `BaseEntity`:
* `paciente`: `@ManyToOne(fetch = FetchType.LAZY, optional = false)` -> `Paciente`
* `fechaEvaluacion`: `LocalDate` (`@NotNull`, por defecto `LocalDate.now()`)
* `fototipo`: `FototipoFitzpatrick` (`@Enumerated(EnumType.STRING)`, `@Column(nullable = false)`)
* `escalaGlogau`: `EscalaGlogau` (`@Enumerated(EnumType.STRING)`, `@Column(nullable = false)`)
* `biotipoCutaneo`: `BiotipoCutaneo` (`@Enumerated(EnumType.STRING)`, `@Column(nullable = false)`)
* `gradoAlteracion`: `GradoAlteracion` (`@Enumerated(EnumType.STRING)`, `@Column(nullable = false)`)
* `detalleAlteracion`: `String` (`@Column(length = 500)`, nullable — ej. "Acné comedogénico, rosácea leve")
* `gradoFlacidez`: `GradoFlacidez` (`@Enumerated(EnumType.STRING)`, `@Column(nullable = false)`)
* `zonasATratar`: `List<ZonaTratamiento>` (`@JdbcTypeCode(SqlTypes.JSON)`, `@Column(columnDefinition = "jsonb", nullable = false)`)
* `observaciones`: `String` (`@Column(columnDefinition = "TEXT")`, nullable)

### 4.3. Contratos REST (`/api/v1/pacientes/{pacienteId}/evaluaciones`)

1. **Registrar Evaluación Cosmetológica**
   * **Método y Ruta:** `POST /api/v1/pacientes/{pacienteId}/evaluaciones`
   * **Request Body (`EvaluacionRequestDTO`):**
     ```json
     {
       "fechaEvaluacion": "2026-12-01",
       "fototipo": "TIPO_III",
       "escalaGlogau": "GRADO_II",
       "biotipoCutaneo": "MIXTA",
       "gradoAlteracion": "LEVE",
       "detalleAlteracion": "Deshidratación superficial en mejillas",
       "gradoFlacidez": "SIN_FLACIDEZ",
       "zonasATratar": ["FRENTE", "POMULOS_MEJILLAS", "SURCO_NASOGENIANO"],
       "observaciones": "Evitar ácidos irritantes en primera sesión"
     }
     ```
   * **Validaciones:**
     * `fototipo`, `escalaGlogau`, `biotipoCutaneo`, `gradoAlteracion`, `gradoFlacidez`: `@NotNull`.
     * `zonasATratar`: `@NotEmpty` (al menos una zona seleccionada).
     * `detalleAlteracion`, `observaciones`: `@BlankToNull`.
     * `fechaEvaluacion`: si es `null`, se asigna `LocalDate.now()`. No puede ser fecha futura (`@PastOrPresent`).
     * Si `pacienteId` no existe -> lanza `ResourceNotFoundException` (`404 Not Found`).
   * **Response (`201 Created` — `EvaluacionResponseDTO`):**
     ```json
     {
       "id": "d5bcf35f-53e7-4a2d-b61f-31a381c11901",
       "pacienteId": "9e07e136-733a-45b7-812f-8f31c083a10d",
       "fechaEvaluacion": "2026-12-01",
       "fototipo": "TIPO_III",
       "escalaGlogau": "GRADO_II",
       "biotipoCutaneo": "MIXTA",
       "gradoAlteracion": "LEVE",
       "detalleAlteracion": "Deshidratación superficial en mejillas",
       "gradoFlacidez": "SIN_FLACIDEZ",
       "zonasATratar": ["FRENTE", "POMULOS_MEJILLAS", "SURCO_NASOGENIANO"],
       "observaciones": "Evitar ácidos irritantes en primera sesión"
     }
     ```

2. **Listar Evaluaciones del Paciente**
   * **Método y Ruta:** `GET /api/v1/pacientes/{pacienteId}/evaluaciones`
   * **Comportamiento:** Devuelve `List<EvaluacionResponseDTO>` ordenada por `fechaEvaluacion DESC, id DESC`. El primer elemento (`index 0`) representa la evaluación vigente. Si el paciente no tiene evaluaciones, devuelve `200 OK` con `[]`. Si `pacienteId` no existe, devuelve `404 Not Found`.

### 4.4. Tests de Integración (`EvaluacionServiceTest`)
* Extender `BaseIntegrationTest` (`ContainerPostgresql`):
  1. Crear evaluación válida asociada a un paciente existente y verificar persistencia de `zonasATratar` en JSONB.
  2. Listar evaluaciones de un paciente y validar ordenamiento cronológico descendente.
  3. Lanzar `ResourceNotFoundException` al intentar registrar o consultar evaluaciones de un `pacienteId` inexistente.
  4. Rechazar payload sin `zonasATratar` o con escalas obligatorias nulas.

---

## 5. Especificación Frontend (`client/`)

### 5.1. Slices por Caso de Uso (`client/src/features/`)
1. `add-evaluacion-cosmetologica/`:
   * `adapters/api-contract.ts` (`CreateEvaluacionApiRequest`, `EvaluacionApiResponse`)
   * `adapters/request/evaluacion.request.ts` (`toCreateEvaluacionApiRequest`)
   * `types/evaluacion-form.types.ts` (`EvaluacionFormValues`)
   * `services/add-evaluacion.service.ts`
   * `hooks/use-add-evaluacion.ts`
   * `components/ModalCreateEvaluacion.tsx`
2. `get-evaluaciones-paciente/`:
   * `adapters/api-contract.ts` (`EvaluacionApiResponse`)
   * `adapters/response/evaluacion.adapter.ts` (`toEvaluacionDomain`, `toEvaluacionList`)
   * `domain/evaluacion.ts` (`EvaluacionCosmetologica`, etiquetas legibles en español para enums y zonas)
   * `services/get-evaluaciones.service.ts`
   * `hooks/use-get-evaluaciones.ts`
   * `components/EvaluacionCosmetologicaCard.tsx` (integrado en `PacienteDetailPage.tsx`)

### 5.2. Reglas de Interfaz Táctil (Mobile / Tablet First)
* **Formulario (`ModalCreateEvaluacion.tsx`):**
  * `FototipoFitzpatrick`: `SegmentedControl` o `Select` con descripción visual clara (I a VI).
  * `EscalaGlogau`: `SegmentedControl` (I, II, III, IV) con texto auxiliar descriptivo según la opción elegida.
  * `BiotipoCutaneo`: `Select` táctil con las 8 opciones clínicas.
  * `GradoAlteracion` y `GradoFlacidez`: `SegmentedControl` de 4 niveles.
  * `detalleAlteracion`: `TextInput` condicional o siempre visible para especificar hallazgos (ej. rosácea, acné, manchas).
  * `zonasATratar`: Dos grupos visuales (`Zonas Faciales` y `Zonas Corporales`) usando `Chip.Group multiple` de Mantine para selección con un solo toque en tablet/celular.
* **Visualización (`EvaluacionCosmetologicaCard.tsx`):**
  * Muestra la última evaluación FC-01 dentro de `PacienteDetailPage.tsx` con badges para fototipo, Glogau, biotipo, alteración, flacidez y chips de las zonas a tratar.
  * Incluye botón `+ Nueva Evaluación FC-01` y acceso desplegable a evaluaciones anteriores si existe más de una.
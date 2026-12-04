# Spec: Ajustes de UI en Pacientes y Evaluación Cosmetológica

## 1. Objetivo
Aplicar tres ajustes solicitados por la clienta sobre la gestión de pacientes y la evaluación cosmetológica:
1. **Eliminar completamente el DNI** del sistema, incluida su columna y los datos históricos almacenados.
2. **Eliminar la subsección "Zonas faciales"** dentro de *Zona a tratar* en la Evaluación Cosmetológica (manteniendo el resto de las zonas/opciones intactas).
3. **Hacer que cada fila/tarjeta del listado de pacientes sea completamente clickeable** para navegar al detalle del paciente.

---

## 2. Requerimientos detallados

### 2.1. Eliminación completa del DNI
- **Frontend (`client/`):**
  - **Formulario de Alta / Edición de Paciente:** Quitar el input de `DNI` y eliminar cualquier validación obligatoria asociada al DNI en el esquema/estado del formulario.
  - **Listado de Pacientes:**
    - Quitar la columna o dato `DNI` de cada registro/tarjeta de paciente (manteniendo nombre y apellido, email, teléfono, alertas, etc.).
    - Actualizar el placeholder del buscador para buscar por nombre, apellido o teléfono y quitar el filtrado por DNI.
  - **Detalle del Paciente (`PacienteDetalle`):** Quitar la visualización del DNI en la cabecera o datos personales.
  - **Payloads / Tipos:** Quitar `dni` de todos los contratos y tipos; no enviarlo al crear o editar pacientes.
- **Backend (`server/`):**
  - Quitar el campo de los DTOs, entidad, validadores, repositorios y servicios.
  - Agregar una migración Flyway que elimine la columna `dni` de `pacientes`, incluyendo los datos históricos asociados.
  - Cambiar la búsqueda para filtrar por nombre y teléfono.

### 2.2. Eliminar "Zonas faciales" en Evaluación Cosmetológica
- **Frontend (`client/`):**
  - Localizar el componente o catálogo de opciones de **Zona a tratar** dentro de la Evaluación Cosmetológica (`EvaluacionCosmetologicaForm` / `EvaluacionDetalle` / constantes de zonas).
  - Eliminar el bloque/grupo **"Zonas faciales"** y todos sus chips/opciones (`Frente`, `Entrecejo`, `Contorno de ojos`, `Pómulos y mejillas`, `Nariz`, `Surco nasogeniano`, `Labios y zona peribucal`, `Mentón y óvalo facial`, `Cuello`, `Escote`).
  - Conservar sin cambios las demás categorías de *Zona a tratar* (por ejemplo, zonas corporales u otras secciones existentes).
  - **Compatibilidad con evaluaciones históricas:** Si una evaluación antigua ya guardada en la base de datos llegara a contener alguna de esas etiquetas en su array/lista de zonas seleccionadas, al visualizar el detalle histórico renderizar los valores guardados sin romper la vista (no asumir que todos los strings guardados deben existir en el catálogo actual).

### 2.3. Listado de pacientes clickeable al detalle
- **Frontend (`client/`):**
  - En la vista **Listado de Pacientes** (`PacientesPage` / `PacienteCard` / fila de tabla):
    - Hacer que **todo el contenedor de cada registro/tarjeta** de paciente sea clickeable y navegue a la ruta de detalle del paciente (`/pacientes/:id`).
    - Agregar estilos visuales de interactividad: `cursor: pointer`, estado `:hover` sutil (cambio de fondo o elevación/borde) y soporte de accesibilidad por teclado (`role="button"` o `<Link>`, `tabIndex={0}`, navegación con `Enter`).
    - **Prevención de propagación de eventos:** Si dentro de la tarjeta/fila existen botones de acción independientes (como WhatsApp, editar o eliminar), aplicar `e.stopPropagation()` en sus handlers para que al hacer clic en esos botones no se dispare también la navegación al detalle.

---

## 3. Criterios de aceptación y verificación
1. Al crear o editar un paciente, el campo DNI no aparece ni forma parte del payload, y el guardado funciona correctamente.
2. En el listado y en la ficha del paciente no se muestra el DNI ni aparece mencionado en el buscador.
3. En la Evaluación Cosmetológica, bajo *Zona a tratar*, ya no aparece el grupo **Zonas faciales** ni sus 10 chips, pero el resto de las opciones de zonas funcionan y se guardan con normalidad.
4. Al hacer clic en cualquier parte de un registro/tarjeta en el listado de pacientes, redirige inmediatamente al detalle de ese paciente (`/pacientes/:id`).
5. Ejecutar `npm run build` en `client/` (y `./mvnw test-compile` en `server/` si se modificó el DTO/entidad) verificando que compila limpio sin errores.
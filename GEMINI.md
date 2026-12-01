# Contexto y Reglas — Estética Grisel

## Arquitectura Frontend (`client/`)

- **Vertical Slice / Feature-based:** Cada caso de uso vive aislado en `src/features/<feature-name>/` con su estructura (`adapters/`, `components/`, `domain/`, `hooks/`, `pages/`, `services/`, `types/`).
- **Stack obligatorio:** React + TypeScript, Mantine UI (`@mantine/core`, `@mantine/form`, `@mantine/notifications`), TanStack Query y `@tomasmendoza-unq/http-client`. No usar Tailwind ni CSS custom innecesario.
- **Separación de capas:** Los componentes nunca llaman directo a `http-client`; pasan por `services/` y transforman DTOs en `adapters/`.
- **Sincronización con Backend:** Antes de crear o modificar un slice, leer siempre los records/DTOs correspondientes en `../server/src/main/java/com/estetica/grisel/`.

## Flujo Spec-Driven (SDD)

- Ante un feature nuevo o cambio grande, primero redactar/actualizar el spec en `specs/<feature>.md` (contrato API, dominio, UI y casos borde) y esperar aprobación antes de escribir código.

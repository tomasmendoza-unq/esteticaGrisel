# Spec: Formularios declarativos compartidos

## Objetivo

Establecer un unico punto de entrada para construir formularios del cliente. Las features describen sus campos y contratos; `SimpleForm` genera la UI, gestiona el estado de formulario y conecta la conversion al request mediante el adapter de la feature.

## Alcance inicial

- Migrar los formularios de alta y edicion de pacientes.
- Mantener los contratos y servicios existentes del backend; este cambio no modifica el servidor.
- Centralizar controles comunes: texto, email, fecha, area de texto, etiquetas, switches, selects, controles segmentados y grupos de chips.
- Soportar validaciones declarativas, valores iniciales, campos condicionales y disposicion responsive.
- Reutilizar `notifyHandler` para informar el resultado de cada envio.

## Contrato de capas

1. Cada feature declara un objeto `form` con valores iniciales y definiciones de campo: ruta del valor, tipo, etiqueta, placeholder, validacion, opciones visuales y condicion de visibilidad.
2. `SimpleForm<TValues, TRequest>` renderiza los controles definidos y mantiene el estado mediante Mantine Form.
3. La feature entrega su adapter tipado `TValues -> TRequest`. El adapter transforma valores ingresados; no define ni genera los campos visuales.
4. La feature entrega el callback de envio, que llama al service/mutation y devuelve la respuesta del servidor.
5. `SimpleForm` comunica exito o error a `notifyHandler` con mensajes configurados y ejecuta el callback de cierre/limpieza cuando corresponda.

## API propuesta

```ts
interface SimpleFormProps<TValues, TRequest, TResponse> {
  form: SimpleFormDefinition<TValues>;
  adapter: (values: TValues) => TRequest;
  onSubmit: (request: TRequest) => Promise<TResponse>;
  notifications: {
    successTitle: string;
    successMessage: string;
    errorTitle: string;
    errorFallbackMessage: string;
  };
  onSuccess?: (response: TResponse) => void;
  onCancel?: () => void;
}
```

`SimpleFormDefinition<TValues>` contiene `initialValues` y una lista de campos tipados. Las rutas de campo deben corresponder a propiedades de `TValues`; los campos de tipo `tags` y `chips` trabajan con listas de strings. La configuracion admite opciones tipadas, descripciones dependientes del valor, grupos de opciones, reglas de validacion y `visibleWhen` para casos como detalle de medicacion o alergias.

La API final puede variar para seguir los patrones de Mantine y TypeScript del repositorio, pero debe preservar el flujo de capas anterior y evitar que el adapter se use para inferir la UI.

## Comportamiento de UI

- Un orden de campos estable y una disposicion responsive configurable por campo o grupo.
- Validacion antes del envio; no llamar al adapter ni al servicio si el formulario es invalido.
- Estado de envio expuesto en botones y controles para prevenir envios duplicados.
- `onSuccess` solo se ejecuta tras una respuesta exitosa; los errores del servidor se presentan con `notifyHandler`.
- Los campos condicionales conservan el valor solo cuando la feature lo configure explicitamente; por defecto, los valores ocultos no se envian o se limpian segun el adapter.
- La envoltura (modal o pagina) sigue siendo responsabilidad de la feature; `SimpleForm` renderiza el formulario y sus acciones.

## Casos borde

- Respuestas de validacion del servidor con varios campos: mostrar todos los mensajes `errors`, seguidos de `detail`/fallback conforme a `notifyHandler`.
- Valores opcionales vacios, fechas nulas y listas vacias deben mantener el tipo esperado por el adapter.
- Cambiar la visibilidad de campos condicionales no debe provocar errores de tipos ni enviar datos obsoletos accidentalmente.
- Los formularios de alta y edicion pueden tener campos distintos, aunque utilicen el mismo `SimpleForm`.

## Criterios de aceptacion

- Alta y edicion de pacientes se renderizan desde definiciones `form` y el mismo `SimpleForm`.
- La creacion de FC-01 puede declarar selects, controles segmentados con descripciones y chips multiseleccionados agrupados usando el mismo `SimpleForm`.
- Cada formulario conserva su adapter tipado y el request resultante coincide exactamente con el DTO del backend.
- Validacion, estado de envio, notificaciones y acciones de cancelar/exito funcionan sin duplicar logica de UI entre features.
- El build y el lint del cliente pasan; las advertencias preexistentes deben identificarse por separado.

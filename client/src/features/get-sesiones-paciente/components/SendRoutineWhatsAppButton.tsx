import { Button, Tooltip } from '@mantine/core';
import { IconBrandWhatsapp } from '@tabler/icons-react';
import { useGetSesionesPaciente } from '../hooks/use-get-sesiones';
import {
  buildWhatsAppRoutineUrl,
  formatArgentinePhone,
} from '../../../shared/utils/whatsapp';

interface SendRoutineWhatsAppButtonProps {
  pacienteId: string;
  nombre: string;
  apellido: string;
  telefono?: string | null;
}

export function SendRoutineWhatsAppButton({
  pacienteId,
  nombre,
  apellido,
  telefono,
}: SendRoutineWhatsAppButtonProps) {
  const { data: sesiones = [] } = useGetSesionesPaciente(pacienteId);
  const rutinaDomiciliaria = sesiones.find((sesion) =>
    Boolean(sesion.sugerenciasDomiciliarias?.trim()),
  )?.sugerenciasDomiciliarias;
  const hasValidPhone = Boolean(formatArgentinePhone(telefono));
  const hasRoutine = Boolean(rutinaDomiciliaria?.trim());
  const url = buildWhatsAppRoutineUrl({
    nombre,
    apellido,
    telefono,
    rutinaDomiciliaria,
  });
  const disabledReason = !hasValidPhone
    ? 'El paciente no tiene un teléfono registrado'
    : !hasRoutine
      ? 'Cargá una sugerencia de rutina domiciliaria para enviarla'
      : undefined;

  return (
    <Tooltip label={disabledReason ?? ''} disabled={!disabledReason} withArrow>
      <span>
        <Button
          component="a"
          href={url ?? undefined}
          target="_blank"
          rel="noopener noreferrer"
          disabled={!url}
          variant="outline"
          color="green"
          leftSection={<IconBrandWhatsapp size={16} />}
        >
          Enviar rutina
        </Button>
      </span>
    </Tooltip>
  );
}

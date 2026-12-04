import { useState } from 'react';
import {
  Accordion,
  Alert,
  Badge,
  Button,
  Card,
  Center,
  Divider,
  Group,
  Loader,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconAlertCircle, IconPlus } from '@tabler/icons-react';
import { ModalCreateEvaluacion } from '../../add-evaluacion-cosmetologica/components/ModalCreateEvaluacion';
import {
  ALTERACION_LABELS,
  BIOTIPO_LABELS,
  FLACIDEZ_LABELS,
  FOTOTIPO_LABELS,
  GLOGAU_LABELS,
  LESION_LABELS,
  SENSIBILIDAD_LABELS,
  ZONA_LABELS,
  type EvaluacionCosmetologica,
} from '../domain/evaluacion';
import { useGetEvaluacionesPaciente } from '../hooks/use-get-evaluaciones';

interface EvaluacionCosmetologicaCardProps {
  pacienteId: string;
}

function formatEvaluationDate(value: string): string {
  const [year, month, day] = value.split('-');
  return year && month && day ? `${day}/${month}/${year}` : value;
}

function EvaluationField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <Stack gap={2}>
      <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
        {label}
      </Text>
      <Text size="sm" style={{ overflowWrap: 'anywhere' }}>
        {value}
      </Text>
    </Stack>
  );
}

function EvaluationDetails({
  evaluacion,
}: {
  evaluacion: EvaluacionCosmetologica;
}) {
  return (
    <Stack gap="md">
      <Group gap="xs" wrap="wrap">
        <Badge color="pink" variant="light">
          Fitzpatrick: {FOTOTIPO_LABELS[evaluacion.fototipo]}
        </Badge>
        <Badge color="violet" variant="light">
          Glogau: {GLOGAU_LABELS[evaluacion.escalaGlogau]}
        </Badge>
        <Badge color="blue" variant="light">
          {BIOTIPO_LABELS[evaluacion.biotipoCutaneo]}
        </Badge>
        {evaluacion.sensibilidadPiel && (
          <Badge color="orange" variant="light">
            {SENSIBILIDAD_LABELS[evaluacion.sensibilidadPiel]}
          </Badge>
        )}
      </Group>

      <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }}>
        <EvaluationField
          label="Grado de alteración"
          value={ALTERACION_LABELS[evaluacion.gradoAlteracion]}
        />
        <EvaluationField
          label="Grado de flacidez"
          value={FLACIDEZ_LABELS[evaluacion.gradoFlacidez]}
        />
        {evaluacion.detalleAlteracion && (
          <EvaluationField
            label="Detalle de alteración"
            value={evaluacion.detalleAlteracion}
          />
        )}
      </SimpleGrid>

      <Stack gap="xs">
        <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
          Zonas a tratar
        </Text>
        <Group gap="xs" wrap="wrap">
          {evaluacion.zonasATratar.map((zona) => (
            <Badge key={zona} variant="outline" color="pink">
              {ZONA_LABELS[zona] ?? zona}
            </Badge>
          ))}
        </Group>
      </Stack>

      {evaluacion.lesionesPiel.length > 0 && (
        <Stack gap="xs">
          <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
            Lesiones en la piel
          </Text>
          <Group gap="xs" wrap="wrap">
            {evaluacion.lesionesPiel.map((lesion) => (
              <Badge key={lesion} variant="outline" color="orange">
                {LESION_LABELS[lesion] ?? lesion}
              </Badge>
            ))}
          </Group>
        </Stack>
      )}

      {evaluacion.objetivos.length > 0 && (
        <Stack gap="xs">
          <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
            Objetivos
          </Text>
          <Group gap="xs" wrap="wrap">
            {evaluacion.objetivos.map((objetivo) => (
              <Badge key={objetivo} variant="light" color="teal">
                {objetivo}
              </Badge>
            ))}
          </Group>
        </Stack>
      )}

      {evaluacion.observaciones && (
        <>
          <Divider />
          <EvaluationField
            label="Observaciones"
            value={evaluacion.observaciones}
          />
        </>
      )}
    </Stack>
  );
}

export function EvaluacionCosmetologicaCard({
  pacienteId,
}: EvaluacionCosmetologicaCardProps) {
  const [createOpened, { open: openCreate, close: closeCreate }] =
    useDisclosure(false);
  const [expandedHistory, setExpandedHistory] = useState<string | null>(null);
  const {
    data: evaluaciones = [],
    isLoading,
    isError,
    error,
  } = useGetEvaluacionesPaciente(pacienteId);
  const [latest, ...history] = evaluaciones;

  return (
    <>
      <Card withBorder radius="md" p="lg">
        <Stack gap="md">
          <Group justify="space-between" align="center" wrap="wrap">
            <div>
              <Title order={4}>Evaluación cosmetológica (FC-01)</Title>
              <Text size="sm" c="dimmed">
                Diagnóstico cutáneo y zonas de tratamiento
              </Text>
            </div>
            <Button
              color="pink"
              leftSection={<IconPlus size={16} />}
              onClick={openCreate}
            >
              Nueva evaluación
            </Button>
          </Group>

          {isLoading && (
            <Center py="md">
              <Loader color="pink" />
            </Center>
          )}

          {isError && (
            <Alert
              icon={<IconAlertCircle size={16} />}
              title="No se pudo cargar el historial FC-01"
              color="red"
            >
              {error instanceof Error
                ? error.message
                : 'No se pudo conectar con el servidor.'}
            </Alert>
          )}

          {!isLoading && !isError && !latest && (
            <Text size="sm" c="dimmed">
              Todavía no hay evaluaciones cosmetológicas registradas.
            </Text>
          )}

          {!isLoading && !isError && latest && (
            <Stack gap="md">
              <Group gap="xs">
                <Badge color="teal">Evaluación vigente</Badge>
                <Text size="sm" c="dimmed">
                  {formatEvaluationDate(latest.fechaEvaluacion)}
                </Text>
              </Group>
              <EvaluationDetails evaluacion={latest} />

              {history.length > 0 && (
                <>
                  <Divider label="Evaluaciones anteriores" labelPosition="left" />
                  <Accordion
                    value={expandedHistory}
                    onChange={setExpandedHistory}
                    variant="separated"
                  >
                    {history.map((evaluacion) => (
                      <Accordion.Item
                        key={evaluacion.id}
                        value={evaluacion.id}
                      >
                        <Accordion.Control>
                          Evaluación del{' '}
                          {formatEvaluationDate(evaluacion.fechaEvaluacion)}
                        </Accordion.Control>
                        <Accordion.Panel>
                          <EvaluationDetails evaluacion={evaluacion} />
                        </Accordion.Panel>
                      </Accordion.Item>
                    ))}
                  </Accordion>
                </>
              )}
            </Stack>
          )}
        </Stack>
      </Card>

      <ModalCreateEvaluacion
        pacienteId={pacienteId}
        opened={createOpened}
        onClose={closeCreate}
      />
    </>
  );
}

import {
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
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import {
    IconAlertCircle,
    IconAlertTriangle,
    IconArrowLeft,
    IconBrandWhatsapp,
    IconEdit,
    IconTrash,
} from "@tabler/icons-react";
import { useNavigate, useParams } from "react-router";
import { useGetPacienteById } from "../hooks/use-get-paciente-by-id";
import { APP_PATHS } from "../../../app/router/app-routes";
import { ModalEditPaciente } from "../../edit-paciente/components/ModalEditPaciente";
import { ConfirmDeletePacienteModal } from "../../delete-paciente/components/ConfirmDeletePacienteModal";
import { EvaluacionCosmetologicaCard } from "../../get-evaluaciones-paciente/components/EvaluacionCosmetologicaCard";
import { SesionesHistorialCard } from "../../get-sesiones-paciente/components/SesionesHistorialCard";
import { SendRoutineWhatsAppButton } from "../../get-sesiones-paciente/components/SendRoutineWhatsAppButton";

function formatFechaNacimiento(value?: string): string {
    if (!value) {
        return "No registrada";
    }

    const [year, month, day] = value.split("-");
    return year && month && day ? `${day}/${month}/${year}` : value;
}

export function PacienteDetailPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [editOpened, { open: openEdit, close: closeEdit }] =
        useDisclosure(false);
    const [deleteOpened, { open: openDelete, close: closeDelete }] =
        useDisclosure(false);

    const {
        data: paciente,
        isLoading,
        isError,
        error,
    } = useGetPacienteById(id);

    if (isLoading) {
        return (
            <Center py="xl">
                <Loader color="pink" />
            </Center>
        );
    }

    if (isError || !paciente) {
        return (
            <Stack gap="md">
                <Button
                    variant="subtle"
                    leftSection={<IconArrowLeft size={16} />}
                    onClick={() => navigate(APP_PATHS.PACIENTES)}
                    w="fit-content"
                >
                    Volver al listado
                </Button>
                <Alert
                    icon={<IconAlertCircle size={16} />}
                    title="No se pudo cargar la ficha"
                    color="red"
                >
                    {error instanceof Error
                        ? error.message
                        : "Paciente no encontrado"}
                </Alert>
            </Stack>
        );
    }

    const { anamnesis } = paciente;

    return (
        <Stack gap="md">
            <Group
                justify="space-between"
                wrap="wrap"
            >
                <Button
                    variant="subtle"
                    leftSection={<IconArrowLeft size={16} />}
                    onClick={() => navigate(APP_PATHS.PACIENTES)}
                >
                    Volver al listado
                </Button>
                <Group gap="sm">
                    <Button
                        component="a"
                        href={paciente.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="light"
                        color="green"
                        leftSection={<IconBrandWhatsapp size={16} />}
                    >
                        WhatsApp
                    </Button>
                    <SendRoutineWhatsAppButton
                        pacienteId={paciente.id}
                        nombre={paciente.nombre}
                        apellido={paciente.apellido}
                        telefono={paciente.telefono}
                    />
                    <Button
                        color="pink"
                        leftSection={<IconEdit size={16} />}
                        onClick={openEdit}
                    >
                        Editar ficha
                    </Button>
                    <Button
                        variant="light"
                        color="red"
                        leftSection={<IconTrash size={16} />}
                        onClick={openDelete}
                    >
                        Eliminar
                    </Button>
                </Group>
            </Group>

            <Card
                withBorder
                radius="md"
                p="lg"
            >
                <Stack gap="md">
                    <Group
                        justify="space-between"
                        align="flex-start"
                    >
                        <div>
                            <Title order={3}>{paciente.nombreCompleto}</Title>
                            <Text
                                size="sm"
                                c="dimmed"
                            >
                                DNI: {paciente.dni || "No registrado"} · Tel:{" "}
                                {paciente.telefono}
                            </Text>
                        </div>
                        {anamnesis.embarazoOLactancia && (
                            <Badge
                                color="red"
                                size="lg"
                                leftSection={<IconAlertTriangle size={14} />}
                            >
                                Embarazo / Lactancia
                            </Badge>
                        )}
                    </Group>

                    <Divider
                        label="Datos Personales"
                        labelPosition="left"
                    />

                    <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }}>
                        <div>
                            <Text
                                size="xs"
                                c="dimmed"
                                tt="uppercase"
                                fw={600}
                            >
                                Email
                            </Text>
                            <Text size="sm">
                                {paciente.email || "No registrado"}
                            </Text>
                        </div>
                        <div>
                            <Text
                                size="xs"
                                c="dimmed"
                                tt="uppercase"
                                fw={600}
                            >
                                Fecha de nacimiento
                            </Text>
                            <Text size="sm">
                                {formatFechaNacimiento(paciente.fechaNacimiento)}
                            </Text>
                        </div>
                        <div>
                            <Text
                                size="xs"
                                c="dimmed"
                                tt="uppercase"
                                fw={600}
                            >
                                Ocupación
                            </Text>
                            <Text size="sm">
                                {paciente.ocupacion || "No registrada"}
                            </Text>
                        </div>
                        <div>
                            <Text
                                size="xs"
                                c="dimmed"
                                tt="uppercase"
                                fw={600}
                            >
                                Profesional tratante
                            </Text>
                            <Text size="sm">
                                {paciente.profesionalTratante || "No registrado"}
                            </Text>
                        </div>
                    </SimpleGrid>

                    <div>
                        <Text
                            size="xs"
                            c="dimmed"
                            tt="uppercase"
                            fw={600}
                        >
                            Observaciones generales
                        </Text>
                        <Text size="sm">
                            {anamnesis.observacionesGenerales || "Sin observaciones"}
                        </Text>
                    </div>

                    <Divider
                        label="Anamnesis Clínica"
                        labelPosition="left"
                    />

                    <SimpleGrid cols={{ base: 1, sm: 2 }}>
                        <div>
                            <Text
                                size="xs"
                                c="dimmed"
                                tt="uppercase"
                                fw={600}
                            >
                                Alergias
                            </Text>
                            <Text size="sm">
                                {anamnesis.alergias.length > 0
                                    ? anamnesis.alergias.join(", ")
                                    : "Ninguna declarada"}
                            </Text>
                        </div>
                        {anamnesis.detalleAlergias && (
                            <div>
                                <Text
                                    size="xs"
                                    c="dimmed"
                                    tt="uppercase"
                                    fw={600}
                                >
                                    Detalle de alergias
                                </Text>
                                <Text size="sm">{anamnesis.detalleAlergias}</Text>
                            </div>
                        )}
                        <div>
                            <Text
                                size="xs"
                                c="dimmed"
                                tt="uppercase"
                                fw={600}
                            >
                                Medicación actual
                            </Text>
                            <Text size="sm">
                                {anamnesis.tomaMedicacion
                                    ? anamnesis.detalleMedicacion ||
                                      "Sí, sin detalle registrado"
                                    : "No declarada"}
                            </Text>
                        </div>
                        <div>
                            <Text
                                size="xs"
                                c="dimmed"
                                tt="uppercase"
                                fw={600}
                            >
                                Antecedentes médicos
                            </Text>
                            <Text size="sm">
                                {anamnesis.antecedentesMedicos.length > 0
                                    ? anamnesis.antecedentesMedicos.join(", ")
                                    : "Ninguno declarado"}
                            </Text>
                        </div>
                        <div>
                            <Text
                                size="xs"
                                c="dimmed"
                                tt="uppercase"
                                fw={600}
                            >
                                Marcapasos / prótesis metálicas
                            </Text>
                            <Text size="sm">
                                {anamnesis.usaMarcapasosOProtesisMetalicas
                                    ? "Sí"
                                    : "No"}
                            </Text>
                        </div>
                    </SimpleGrid>
                </Stack>
            </Card>

            <EvaluacionCosmetologicaCard pacienteId={paciente.id} />

            <SesionesHistorialCard pacienteId={paciente.id} />

            <ModalEditPaciente
                pacienteId={paciente.id}
                opened={editOpened}
                onClose={closeEdit}
            />

            <ConfirmDeletePacienteModal
                paciente={{
                    id: paciente.id,
                    nombreCompleto: paciente.nombreCompleto,
                }}
                opened={deleteOpened}
                onClose={closeDelete}
                onDeleted={() => navigate(APP_PATHS.PACIENTES)}
            />
        </Stack>
    );
}

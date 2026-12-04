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

function calculateAge(value?: string): number | undefined {
    if (!value) {
        return undefined;
    }

    const [year, month, day] = value.split("-").map(Number);
    if (!year || !month || !day) {
        return undefined;
    }

    const today = new Date();
    const birthdayHasPassed =
        today.getMonth() + 1 > month ||
        (today.getMonth() + 1 === month && today.getDate() >= day);
    const age =
        today.getFullYear() - year - (birthdayHasPassed ? 0 : 1);

    return age >= 0 ? age : undefined;
}

function DetailField({
    label,
    value,
}: {
    label: string;
    value: string;
}) {
    return (
        <div>
            <Text
                size="xs"
                c="dimmed"
                tt="uppercase"
                fw={600}
            >
                {label}
            </Text>
            <Text size="sm">{value}</Text>
        </div>
    );
}

function listValue(values: string[], emptyValue: string): string {
    return values.length > 0 ? values.join(", ") : emptyValue;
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
    const edad = calculateAge(paciente.fechaNacimiento);
    const embarazoYLactancia = [
        anamnesis.embarazo && "Embarazo",
        anamnesis.lactancia && "Lactancia",
        !anamnesis.embarazo &&
            !anamnesis.lactancia &&
            anamnesis.embarazoOLactancia &&
            "Embarazo / Lactancia (dato anterior)",
    ].filter(Boolean);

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
                                Tel: {paciente.telefono}
                            </Text>
                        </div>
                        <Group gap="xs" wrap="wrap">
                            {embarazoYLactancia.length > 0 && (
                                <Badge
                                    color="red"
                                    size="lg"
                                    leftSection={<IconAlertTriangle size={14} />}
                                >
                                    {embarazoYLactancia.join(" / ")}
                                </Badge>
                            )}
                            {anamnesis.tieneImplantes && (
                                <Badge
                                    color="orange"
                                    size="lg"
                                    leftSection={<IconAlertTriangle size={14} />}
                                >
                                    Implantes: Sí — {anamnesis.detalleImplante || "sin detalle"}
                                </Badge>
                            )}
                        </Group>
                    </Group>

                    <Divider
                        label="Datos Personales"
                        labelPosition="left"
                    />

                    <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }}>
                        <DetailField
                            label="Email"
                            value={paciente.email || "No registrado"}
                        />
                        <DetailField
                            label="Fecha de nacimiento"
                            value={formatFechaNacimiento(paciente.fechaNacimiento)}
                        />
                        <DetailField
                            label="Edad"
                            value={edad === undefined ? "No calculable" : `${edad} años`}
                        />
                        <DetailField
                            label="Ocupación"
                            value={paciente.ocupacion || "No registrada"}
                        />
                        <DetailField
                            label="Domicilio"
                            value={paciente.domicilio || "No registrado"}
                        />
                        <DetailField
                            label="Profesional tratante"
                            value={paciente.profesionalTratante || "No registrado"}
                        />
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
                        <DetailField
                            label="Alergias"
                            value={listValue(anamnesis.alergias, "Ninguna declarada")}
                        />
                        <DetailField
                            label="Detalle de alergias"
                            value={anamnesis.detalleAlergias || "Sin detalle"}
                        />
                        <DetailField
                            label="Medicación actual"
                            value={
                                anamnesis.tomaMedicacion
                                    ? anamnesis.detalleMedicacion ||
                                      "Sí, sin detalle registrado"
                                    : "No declarada"
                            }
                        />
                        <DetailField
                            label="Antecedentes médicos"
                            value={listValue(
                                anamnesis.antecedentesMedicos,
                                "Ninguno declarado",
                            )}
                        />
                        <DetailField
                            label="Tratamientos anteriores"
                            value={listValue(
                                anamnesis.tratamientosAnteriores,
                                "Ninguno registrado",
                            )}
                        />
                        <DetailField
                            label="Diabetes"
                            value={anamnesis.diabetes ? "Sí" : "No"}
                        />
                        <DetailField
                            label="Cáncer"
                            value={anamnesis.cancer ? "Sí" : "No"}
                        />
                        <DetailField
                            label="COVID"
                            value={
                                anamnesis.covid
                                    ? anamnesis.secuelasCovid || "Sí, sin secuelas detalladas"
                                    : "No"
                            }
                        />
                        <DetailField
                            label="Embarazo"
                            value={anamnesis.embarazo ? "Sí" : "No"}
                        />
                        <DetailField
                            label="Lactancia"
                            value={anamnesis.lactancia ? "Sí" : "No"}
                        />
                        <DetailField
                            label="Marcapasos"
                            value={anamnesis.marcapasos ? "Sí" : "No"}
                        />
                        <DetailField
                            label="Enfermedades hormonales"
                            value={
                                anamnesis.enfermedadesHormonales
                                    ? anamnesis.detalleEnfermedadesHormonales ||
                                      "Sí, sin detalle"
                                    : "No"
                            }
                        />
                        <DetailField
                            label="Anticonceptivos"
                            value={anamnesis.anticonceptivos ? "Sí" : "No"}
                        />
                        <DetailField
                            label="Implantes"
                            value={
                                anamnesis.tieneImplantes
                                    ? anamnesis.detalleImplante || "Sí, sin detalle"
                                    : "No"
                            }
                        />
                        <DetailField
                            label="Cirugías"
                            value={listValue(anamnesis.cirugias, "Ninguna registrada")}
                        />
                        <DetailField
                            label="Toma alcohol"
                            value={anamnesis.tomaAlcohol ? "Sí" : "No"}
                        />
                        <DetailField
                            label="Fuma"
                            value={anamnesis.fuma ? "Sí" : "No"}
                        />
                        <DetailField
                            label="Toma sol"
                            value={anamnesis.tomaSol ? "Sí" : "No"}
                        />
                        <DetailField
                            label="Dato anterior: embarazo o lactancia"
                            value={anamnesis.embarazoOLactancia ? "Sí" : "No"}
                        />
                        <DetailField
                            label="Dato anterior: marcapasos o prótesis metálicas"
                            value={
                                anamnesis.usaMarcapasosOProtesisMetalicas ? "Sí" : "No"
                            }
                        />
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

import {
    ActionIcon,
    Badge,
    Card,
    Center,
    Group,
    Loader,
    SimpleGrid,
    Stack,
    Table,
    Text,
    Tooltip,
} from "@mantine/core";
import {
    IconAlertTriangle,
    IconBrandWhatsapp,
    IconEdit,
    IconEye,
    IconTrash,
} from "@tabler/icons-react";
import type { KeyboardEvent } from "react";
import type { Pacient } from "../domain/paciente";

interface PacientesTableProps {
    pacientes: Pacient[];
    isLoading: boolean;
    hasSearchFilter: boolean;
    onViewDetail: (id: string) => void;
    onEdit: (id: string) => void;
    onDelete: (paciente: Pacient) => void;
}

interface PacienteActionsProps
    extends Pick<
        PacientesTableProps,
        "onViewDetail" | "onEdit" | "onDelete"
    > {
    paciente: Pacient;
    touchTarget?: boolean;
}

function PacienteActions({
    paciente,
    onViewDetail,
    onEdit,
    onDelete,
    touchTarget = false,
}: PacienteActionsProps) {
    return (
        <Group
            gap="xs"
            justify="flex-end"
            wrap="nowrap"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => event.stopPropagation()}
        >
            <Tooltip label="Contactar por WhatsApp">
                <ActionIcon
                    component="a"
                    href={paciente.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="light"
                    color="green"
                    aria-label="WhatsApp"
                    size={touchTarget ? 44 : undefined}
                >
                    <IconBrandWhatsapp size={16} />
                </ActionIcon>
            </Tooltip>
            <Tooltip label="Ver ficha clínica">
                <ActionIcon
                    variant="light"
                    color="blue"
                    aria-label="Ver ficha"
                    onClick={() => onViewDetail(paciente.id)}
                    size={touchTarget ? 44 : undefined}
                >
                    <IconEye size={16} />
                </ActionIcon>
            </Tooltip>
            <Tooltip label="Editar">
                <ActionIcon
                    variant="light"
                    color="gray"
                    aria-label="Editar"
                    onClick={() => onEdit(paciente.id)}
                    size={touchTarget ? 44 : undefined}
                >
                    <IconEdit size={16} />
                </ActionIcon>
            </Tooltip>
            <Tooltip label="Eliminar">
                <ActionIcon
                    variant="light"
                    color="red"
                    aria-label="Eliminar"
                    onClick={() => onDelete(paciente)}
                    size={touchTarget ? 44 : undefined}
                >
                    <IconTrash size={16} />
                </ActionIcon>
            </Tooltip>
        </Group>
    );
}

export function PacientesTable({
    pacientes,
    isLoading,
    hasSearchFilter,
    onViewDetail,
    onEdit,
    onDelete,
}: PacientesTableProps) {
    if (isLoading) {
        return (
            <Card withBorder radius="md" p={0}>
                <Center py="xl">
                    <Loader color="pink" />
                </Center>
            </Card>
        );
    }

    if (pacientes.length === 0) {
        return (
            <Card withBorder radius="md" p={0}>
                <Center py="xl">
                    <Text c="dimmed">
                        {hasSearchFilter
                            ? "No se encontraron pacientes para esa búsqueda."
                            : "Todavía no hay pacientes registrados."}
                    </Text>
                </Center>
            </Card>
        );
    }

    return (
        <>
            <SimpleGrid cols={{ base: 1, xs: 2 }} spacing="sm" hiddenFrom="sm">
                {pacientes.map((paciente) => (
                    <Card
                        key={paciente.id}
                        withBorder
                        radius="md"
                        p="md"
                        className="patient-record"
                        role="link"
                        tabIndex={0}
                        aria-label={`Ver ficha de ${paciente.nombreCompleto}`}
                        onClick={() => onViewDetail(paciente.id)}
                        onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
                            if (
                                event.key === "Enter" &&
                                event.target === event.currentTarget
                            ) {
                                event.preventDefault();
                                onViewDetail(paciente.id);
                            }
                        }}
                    >
                        <Stack gap="sm">
                            <Stack gap={2}>
                                <Text fw={600}>{paciente.nombreCompleto}</Text>
                                {paciente.email && (
                                    <Text
                                        size="sm"
                                        c="dimmed"
                                        style={{ overflowWrap: "anywhere" }}
                                    >
                                        {paciente.email}
                                    </Text>
                                )}
                            </Stack>

                            <Stack gap={2}>
                                <Text size="xs" c="dimmed">
                                    Teléfono
                                </Text>
                                <Text size="sm">{paciente.telefono}</Text>
                            </Stack>

                            {paciente.tieneAlertasClinicas ? (
                                <Badge
                                    w="fit-content"
                                    color="orange"
                                    variant="light"
                                    leftSection={
                                        <IconAlertTriangle size={12} />
                                    }
                                >
                                    Con alertas clínicas
                                </Badge>
                            ) : (
                                <Badge
                                    w="fit-content"
                                    color="teal"
                                    variant="light"
                                >
                                    Sin alertas
                                </Badge>
                            )}

                            <PacienteActions
                                paciente={paciente}
                                onViewDetail={onViewDetail}
                                onEdit={onEdit}
                                onDelete={onDelete}
                                touchTarget
                            />
                        </Stack>
                    </Card>
                ))}
            </SimpleGrid>

            <Card withBorder radius="md" p={0} visibleFrom="sm">
                <Table.ScrollContainer minWidth={680}>
                    <Table verticalSpacing="sm" highlightOnHover>
                        <Table.Thead>
                            <Table.Tr>
                                <Table.Th>Paciente</Table.Th>
                                <Table.Th>Teléfono</Table.Th>
                                <Table.Th>Anamnesis</Table.Th>
                                <Table.Th ta="right">Acciones</Table.Th>
                            </Table.Tr>
                        </Table.Thead>
                        <Table.Tbody>
                            {pacientes.map((paciente) => (
                                <Table.Tr
                                    key={paciente.id}
                                    className="patient-record"
                                    role="link"
                                    tabIndex={0}
                                    aria-label={`Ver ficha de ${paciente.nombreCompleto}`}
                                    onClick={() => onViewDetail(paciente.id)}
                                    onKeyDown={(
                                        event: KeyboardEvent<HTMLTableRowElement>,
                                    ) => {
                                        if (
                                            event.key === "Enter" &&
                                            event.target === event.currentTarget
                                        ) {
                                            event.preventDefault();
                                            onViewDetail(paciente.id);
                                        }
                                    }}
                                >
                                    <Table.Td>
                                        <Text fw={500}>
                                            {paciente.nombreCompleto}
                                        </Text>
                                        {paciente.email && (
                                            <Text size="xs" c="dimmed">
                                                {paciente.email}
                                            </Text>
                                        )}
                                    </Table.Td>
                                    <Table.Td>{paciente.telefono}</Table.Td>
                                    <Table.Td>
                                        {paciente.tieneAlertasClinicas ? (
                                            <Badge
                                                color="orange"
                                                variant="light"
                                                leftSection={
                                                    <IconAlertTriangle
                                                        size={12}
                                                    />
                                                }
                                            >
                                                Con alertas clínicas
                                            </Badge>
                                        ) : (
                                            <Badge
                                                color="teal"
                                                variant="light"
                                            >
                                                Sin alertas
                                            </Badge>
                                        )}
                                    </Table.Td>
                                    <Table.Td>
                                        <PacienteActions
                                            paciente={paciente}
                                            onViewDetail={onViewDetail}
                                            onEdit={onEdit}
                                            onDelete={onDelete}
                                        />
                                    </Table.Td>
                                </Table.Tr>
                            ))}
                        </Table.Tbody>
                    </Table>
                </Table.ScrollContainer>
            </Card>
        </>
    );
}

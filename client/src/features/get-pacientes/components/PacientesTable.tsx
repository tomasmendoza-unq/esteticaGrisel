import {
    ActionIcon,
    Badge,
    Card,
    Center,
    Group,
    Loader,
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
import type { Pacient } from "../domain/paciente";

interface PacientesTableProps {
    pacientes: Pacient[];
    isLoading: boolean;
    hasSearchFilter: boolean;
    onViewDetail: (id: string) => void;
    onEdit: (id: string) => void;
    onDelete: (paciente: Pacient) => void;
}

export function PacientesTable({
    pacientes,
    isLoading,
    hasSearchFilter,
    onViewDetail,
    onEdit,
    onDelete,
}: PacientesTableProps) {
    return (
        <Card
            withBorder
            radius="md"
            p={0}
        >
            {isLoading ? (
                <Center py="xl">
                    <Loader color="pink" />
                </Center>
            ) : pacientes.length === 0 ? (
                <Center py="xl">
                    <Text c="dimmed">
                        {hasSearchFilter
                            ? "No se encontraron pacientes para esa búsqueda."
                            : "Todavía no hay pacientes registrados."}
                    </Text>
                </Center>
            ) : (
                <Table.ScrollContainer minWidth={680}>
                    <Table
                        verticalSpacing="sm"
                        highlightOnHover
                    >
                        <Table.Thead>
                            <Table.Tr>
                                <Table.Th>Paciente</Table.Th>
                                <Table.Th>DNI</Table.Th>
                                <Table.Th>Teléfono</Table.Th>
                                <Table.Th>Anamnesis</Table.Th>
                                <Table.Th ta="right">Acciones</Table.Th>
                            </Table.Tr>
                        </Table.Thead>
                        <Table.Tbody>
                            {pacientes.map((paciente) => (
                                <Table.Tr key={paciente.id}>
                                    <Table.Td>
                                        <Text fw={500}>
                                            {paciente.nombreCompleto}
                                        </Text>
                                        {paciente.email && (
                                            <Text
                                                size="xs"
                                                c="dimmed"
                                            >
                                                {paciente.email}
                                            </Text>
                                        )}
                                    </Table.Td>
                                    <Table.Td>{paciente.dni || "—"}</Table.Td>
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
                                        <Group
                                            gap="xs"
                                            justify="flex-end"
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
                                                >
                                                    <IconBrandWhatsapp
                                                        size={16}
                                                    />
                                                </ActionIcon>
                                            </Tooltip>
                                            <Tooltip label="Ver ficha clínica">
                                                <ActionIcon
                                                    variant="light"
                                                    color="blue"
                                                    aria-label="Ver ficha"
                                                    onClick={() =>
                                                        onViewDetail(
                                                            paciente.id,
                                                        )
                                                    }
                                                >
                                                    <IconEye size={16} />
                                                </ActionIcon>
                                            </Tooltip>
                                            <Tooltip label="Editar">
                                                <ActionIcon
                                                    variant="light"
                                                    color="gray"
                                                    aria-label="Editar"
                                                    onClick={() =>
                                                        onEdit(paciente.id)
                                                    }
                                                >
                                                    <IconEdit size={16} />
                                                </ActionIcon>
                                            </Tooltip>
                                            <Tooltip label="Eliminar">
                                                <ActionIcon
                                                    variant="light"
                                                    color="red"
                                                    aria-label="Eliminar"
                                                    onClick={() =>
                                                        onDelete(paciente)
                                                    }
                                                >
                                                    <IconTrash size={16} />
                                                </ActionIcon>
                                            </Tooltip>
                                        </Group>
                                    </Table.Td>
                                </Table.Tr>
                            ))}
                        </Table.Tbody>
                    </Table>
                </Table.ScrollContainer>
            )}
        </Card>
    );
}

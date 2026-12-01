import { useState } from "react";
import { Alert, Button, Card, Group, Stack } from "@mantine/core";
import { useDebouncedValue, useDisclosure } from "@mantine/hooks";
import { IconAlertCircle, IconPlus } from "@tabler/icons-react";
import { useNavigate } from "react-router";
import { PacientesTable } from "../components/PacientesTable";
import { SearchPaciente } from "../components/SearchPaciente";
import type { Pacient } from "../domain/paciente";
import { useGetPacientes } from "../hooks/use-get-pacientes";
import { buildPath } from "../../../core/routes";
import { APP_PATHS } from "../../../app/router/app-routes";
import { ModalCreatePaciente } from "../../add-paciente/components/ModalCreatePaciente";
import { ModalEditPaciente } from "../../edit-paciente/components/ModalEditPaciente";
import { ConfirmDeletePacienteModal } from "../../delete-paciente/components/ConfirmDeletePacienteModal";

export function PacientesListPage() {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const [debouncedSearch] = useDebouncedValue(search, 300);

    const [createOpened, { open: openCreate, close: closeCreate }] =
        useDisclosure(false);
    const [editingPacienteId, setEditingPacienteId] = useState<string | null>(
        null,
    );
    const [deletingPaciente, setDeletingPaciente] = useState<Pacient | null>(
        null,
    );

    const {
        data: pacientes = [],
        isLoading,
        isError,
        error,
    } = useGetPacientes(debouncedSearch);

    return (
        <Stack gap="md">
            <Card
                withBorder
                radius="md"
                p="md"
            >
                <Group
                    justify="space-between"
                    wrap="wrap"
                    gap="sm"
                >
                    <SearchPaciente
                        value={search}
                        onChange={setSearch}
                    />
                    <Button
                        leftSection={<IconPlus size={16} />}
                        color="pink"
                        onClick={openCreate}
                    >
                        Nuevo Paciente
                    </Button>
                </Group>
            </Card>

            {isError && (
                <Alert
                    icon={<IconAlertCircle size={16} />}
                    title="Error al cargar pacientes"
                    color="red"
                >
                    {error instanceof Error
                        ? error.message
                        : "No se pudo conectar con el servidor"}
                </Alert>
            )}

            <PacientesTable
                pacientes={pacientes}
                isLoading={isLoading}
                hasSearchFilter={Boolean(debouncedSearch.trim())}
                onViewDetail={(id) =>
                    navigate(buildPath(APP_PATHS.PACIENTE_DETAIL, { id }))
                }
                onEdit={(id) => setEditingPacienteId(id)}
                onDelete={(paciente) => setDeletingPaciente(paciente)}
            />

            <ModalCreatePaciente
                opened={createOpened}
                onClose={closeCreate}
            />

            <ModalEditPaciente
                pacienteId={editingPacienteId}
                opened={Boolean(editingPacienteId)}
                onClose={() => setEditingPacienteId(null)}
            />

            <ConfirmDeletePacienteModal
                paciente={
                    deletingPaciente
                        ? {
                              id: deletingPaciente.id,
                              nombreCompleto: deletingPaciente.nombreCompleto,
                          }
                        : null
                }
                opened={Boolean(deletingPaciente)}
                onClose={() => setDeletingPaciente(null)}
            />
        </Stack>
    );
}

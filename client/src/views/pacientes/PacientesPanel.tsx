import { Button, Tabs } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconPlus, IconUsers } from "@tabler/icons-react";
import { PacientesListPage } from "../../features/get-pacientes/pages/PacientesListPage";
import { ModalCreatePaciente } from "../../features/add-paciente/components/ModalCreatePaciente";

export function PacientesPanel() {
    const [createOpened, { open: openCreate, close: closeCreate }] =
        useDisclosure(false);

    return (
        <>
            <Tabs
                defaultValue="listado"
                color="pink"
            >
                <Tabs.List
                    justify="space-between"
                    mb="md"
                >
                    <Tabs.Tab
                        value="listado"
                        leftSection={<IconUsers size={16} />}
                    >
                        Listado de Pacientes
                    </Tabs.Tab>
                    <Button
                        size="xs"
                        color="pink"
                        leftSection={<IconPlus size={14} />}
                        onClick={openCreate}
                        mb={4}
                    >
                        Nuevo Paciente
                    </Button>
                </Tabs.List>

                <Tabs.Panel value="listado">
                    <PacientesListPage />
                </Tabs.Panel>
            </Tabs>

            <ModalCreatePaciente
                opened={createOpened}
                onClose={closeCreate}
            />
        </>
    );
}

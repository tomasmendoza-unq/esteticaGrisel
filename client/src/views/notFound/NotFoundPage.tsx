import { Button, Center, Stack, Text, Title } from "@mantine/core";
import { IconArrowLeft } from "@tabler/icons-react";
import { useNavigate } from "react-router";
import { APP_PATHS } from "../../app/router/app-routes";

export function NotFoundPage() {
    const navigate = useNavigate();

    return (
        <Center h="60vh">
            <Stack
                align="center"
                gap="sm"
            >
                <Title
                    order={1}
                    c="pink"
                >
                    404
                </Title>
                <Title order={3}>Página no encontrada</Title>
                <Text
                    c="dimmed"
                    size="sm"
                    ta="center"
                    maw={360}
                >
                    La ruta a la que intentaste acceder no existe o fue movida.
                </Text>
                <Button
                    mt="sm"
                    color="pink"
                    variant="light"
                    leftSection={<IconArrowLeft size={16} />}
                    onClick={() => navigate(APP_PATHS.PACIENTES)}
                >
                    Volver a Pacientes
                </Button>
            </Stack>
        </Center>
    );
}

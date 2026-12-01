import { useEffect } from "react";
import {
    Anchor,
    AppShell,
    Breadcrumbs,
    Burger,
    Group,
    NavLink,
    Stack,
    Text,
    Title,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconHeartRateMonitor, IconUsers } from "@tabler/icons-react";
import { Link, Outlet, useLocation } from "react-router";
import { APP_PATHS } from "../router/app-routes";
import { useRouteMeta } from "../../core/routes";

export function MainLayout() {
    const [opened, { toggle, close }] = useDisclosure();
    const location = useLocation();
    const { breadcrumbs, pageTitle } = useRouteMeta("Estética Grisel");

    useEffect(() => {
        document.title = `${pageTitle} | Estética Grisel`;
    }, [pageTitle]);

    return (
        <AppShell
            header={{ height: 60 }}
            navbar={{
                width: 250,
                breakpoint: "sm",
                collapsed: { mobile: !opened },
            }}
            padding="md"
        >
            <AppShell.Header>
                <Group
                    h="100%"
                    px="md"
                    justify="space-between"
                >
                    <Group gap="sm">
                        <Burger
                            opened={opened}
                            onClick={toggle}
                            hiddenFrom="sm"
                            size="sm"
                        />
                        <IconHeartRateMonitor
                            size={24}
                            color="var(--mantine-color-pink-6)"
                        />
                        <Text
                            fw={700}
                            size="lg"
                        >
                            Estética Grisel
                        </Text>
                    </Group>
                </Group>
            </AppShell.Header>

            <AppShell.Navbar p="md">
                <Stack gap="xs">
                    <Text
                        size="xs"
                        fw={600}
                        c="dimmed"
                        tt="uppercase"
                    >
                        Gestión Clínica
                    </Text>
                    <NavLink
                        component={Link}
                        to={APP_PATHS.PACIENTES}
                        label="Pacientes"
                        leftSection={<IconUsers size={18} />}
                        active={location.pathname.startsWith(
                            APP_PATHS.PACIENTES,
                        )}
                        onClick={close}
                        color="pink"
                        variant="light"
                    />
                </Stack>
            </AppShell.Navbar>

            <AppShell.Main bg="gray.0">
                <Stack gap="md">
                    {breadcrumbs.length > 0 && (
                        <Breadcrumbs>
                            {breadcrumbs.map((item, idx) => {
                                const isLast = idx === breadcrumbs.length - 1;
                                return isLast ? (
                                    <Text
                                        key={item.path}
                                        size="sm"
                                        c="dimmed"
                                    >
                                        {item.label}
                                    </Text>
                                ) : (
                                    <Anchor
                                        key={item.path}
                                        component={Link}
                                        to={item.path}
                                        size="sm"
                                    >
                                        {item.label}
                                    </Anchor>
                                );
                            })}
                        </Breadcrumbs>
                    )}
                    <Title order={2}>{pageTitle}</Title>
                    <Outlet />
                </Stack>
            </AppShell.Main>
        </AppShell>
    );
}

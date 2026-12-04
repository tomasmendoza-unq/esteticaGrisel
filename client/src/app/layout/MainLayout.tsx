import { useEffect } from "react";
import {
    Anchor,
    AppShell,
    Breadcrumbs,
    Burger,
    Button,
    Group,
    Image,
    NavLink,
    Stack,
    Text,
    Title,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconLogout, IconUsers } from "@tabler/icons-react";
import { Link, Outlet, useLocation } from "react-router";
import { useAuth0 } from "@auth0/auth0-react";
import { APP_PATHS } from "../router/app-routes";
import { useRouteMeta } from "../../core/routes";

export function MainLayout() {
    const [opened, { toggle, close }] = useDisclosure();
    const location = useLocation();
    const { breadcrumbs, pageTitle } = useRouteMeta("Estética Grisel");
    const { logout, user } = useAuth0();

    useEffect(() => {
        document.title = `${pageTitle} | Estética Grisel`;
    }, [pageTitle]);

    const handleLogout = () => {
        void logout({
            logoutParams: {
                returnTo: window.location.origin,
            },
        });
    };

    return (
        <AppShell
            header={{ height: { base: 104, sm: 60 } }}
            navbar={{
                width: 250,
                breakpoint: "sm",
                collapsed: { mobile: !opened },
            }}
            padding="md"
        >
            <AppShell.Header>
                <Stack h="100%" justify="center" gap="xs" px="md">
                    <Group h={40} justify="space-between" wrap="nowrap">
                        <Group gap="sm" wrap="nowrap">
                            <Burger
                                opened={opened}
                                onClick={toggle}
                                hiddenFrom="sm"
                                size="sm"
                            />
                            <Image
                                src="https://pub-9d90c9dae70c4952a87aaca280d71948.r2.dev/pacientes/Gemini_Generated_Image_rxcskkrxcskkrxcs-Photoroom.png"
                                alt="Logo Estética Grisel"
                                w={40}
                                h={40}
                                fit="contain"
                            />
                            <Text fw={700} size="lg" truncate="end">
                                Estética Grisel
                            </Text>
                        </Group>
                        <Group gap="xs" visibleFrom="sm" wrap="nowrap">
                            <Text
                                size="xs"
                                c="dimmed"
                                style={{
                                    maxWidth: 180,
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap",
                                }}
                            >
                                {user?.name || user?.email}
                            </Text>
                            <Button
                                size="xs"
                                variant="light"
                                color="pink"
                                leftSection={<IconLogout size={14} />}
                                onClick={handleLogout}
                            >
                                Cerrar sesión
                            </Button>
                        </Group>
                    </Group>
                    <Group
                        h={32}
                        hiddenFrom="sm"
                        justify="space-between"
                        wrap="nowrap"
                    >
                        <Text
                            size="xs"
                            c="dimmed"
                            style={{
                                flex: 1,
                                minWidth: 0,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                            }}
                        >
                            {user?.name || user?.email}
                        </Text>
                        <Button
                            size="xs"
                            variant="light"
                            color="pink"
                            leftSection={<IconLogout size={14} />}
                            onClick={handleLogout}
                        >
                            Cerrar sesión
                        </Button>
                    </Group>
                </Stack>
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

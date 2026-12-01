import { Navigate, type RouteObject } from "react-router";
import { defineRoutes } from "../../core/routes";
import { MainLayout } from "../layout/MainLayout";
import { PacientesPanel } from "../../views/pacientes/PacientesPanel";
import { PacienteDetailViewPage } from "../../views/pacientes/pages/PacienteDetailViewPage";
import { NotFoundPage } from "../../views/notFound/NotFoundPage";
import { Auth0ProviderWithNavigate } from "../../core/auth/Auth0ProviderWithNavigate";
import { ProtectedRoute } from "../../core/auth/ProtectedRoute";

export const APP_PATHS = {
    ROOT: "/",
    PACIENTES: "/pacientes",
    PACIENTE_DETAIL: "/pacientes/:id",
} as const;

export const appRoutes = defineRoutes([
    {
        path: APP_PATHS.ROOT,
        element: (
            <Auth0ProviderWithNavigate>
                <ProtectedRoute>
                    <MainLayout />
                </ProtectedRoute>
            </Auth0ProviderWithNavigate>
        ),
        handle: {
            breadcrumb: "Inicio",
            hideBreadcrumb: true,
        },
        children: [
            {
                index: true,
                element: (
                    <Navigate
                        to={APP_PATHS.PACIENTES}
                        replace
                    />
                ),
            },
            {
                path: "pacientes",
                handle: {
                    breadcrumb: "Pacientes",
                    pageTitle: "Gestión de Pacientes",
                },
                children: [
                    {
                        index: true,
                        element: <PacientesPanel />,
                    },
                    {
                        path: ":id",
                        element: <PacienteDetailViewPage />,
                        handle: {
                            breadcrumb: "Ficha Clínica",
                            pageTitle: "Detalle del Paciente",
                        },
                    },
                ],
            },
            {
                path: "*",
                element: <NotFoundPage />,
                handle: {
                    breadcrumb: "No encontrado",
                    pageTitle: "Página no encontrada",
                    hideBreadcrumb: true,
                },
            },
        ],
    },
]) as RouteObject[];

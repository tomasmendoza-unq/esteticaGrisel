import { MantineProvider } from "@mantine/core";
import { DatesProvider } from "@mantine/dates";
import { Notifications } from "@mantine/notifications";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "dayjs/locale/es";
import { AppRouter } from "./app/router/AppRouter";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 1000 * 60 * 2,
            retry: 1,
            refetchOnWindowFocus: false,
        },
    },
});

export default function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <MantineProvider defaultColorScheme="light">
                <DatesProvider settings={{ locale: "es", firstDayOfWeek: 1 }}>
                    <Notifications position="top-right" />
                    <AppRouter />
                </DatesProvider>
            </MantineProvider>
        </QueryClientProvider>
    );
}

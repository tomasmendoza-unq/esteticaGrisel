export const PACIENTES_URLS = {
  BASE: '/api/v1/pacientes',
  BY_ID: (id: string) => `/api/v1/pacientes/${id}`,
  EVALUACIONES: (pacienteId: string) =>
    `/api/v1/pacientes/${pacienteId}/evaluaciones`,
} as const;

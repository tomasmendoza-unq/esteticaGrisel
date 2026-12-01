export const PACIENTES_URLS = {
  BASE: '/api/v1/pacientes',
  BY_ID: (id: string) => `/api/v1/pacientes/${id}`,
  EVALUACIONES: (pacienteId: string) =>
    `/api/v1/pacientes/${pacienteId}/evaluaciones`,
  SESIONES: (pacienteId: string) =>
    `/api/v1/pacientes/${pacienteId}/sesiones`,
  SESION: (pacienteId: string, sesionId: string) =>
    `/api/v1/pacientes/${pacienteId}/sesiones/${sesionId}`,
  SESION_FOTOS: (sesionId: string) => `/api/v1/sesiones/${sesionId}/fotos`,
  SESION_FOTO: (sesionId: string, fotoId: string) =>
    `/api/v1/sesiones/${sesionId}/fotos/${fotoId}`,
} as const;

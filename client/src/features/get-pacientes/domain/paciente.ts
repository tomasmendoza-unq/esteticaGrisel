export interface Pacient {
    id: string;
    nombre: string;
    apellido: string;
    nombreCompleto: string;
    dni?: string;
    telefono: string;
    whatsappUrl: string;
    email?: string;
    tieneAlertasClinicas: boolean;
}

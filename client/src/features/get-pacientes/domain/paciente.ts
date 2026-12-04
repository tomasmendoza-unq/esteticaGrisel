export interface Pacient {
    id: string;
    nombre: string;
    apellido: string;
    nombreCompleto: string;
    telefono: string;
    whatsappUrl: string;
    email?: string;
    tieneAlertasClinicas: boolean;
}

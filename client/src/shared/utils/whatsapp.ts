export interface WhatsAppRoutineParams {
  nombre: string;
  apellido: string;
  telefono?: string | null;
  rutinaDomiciliaria?: string | null;
}

export function formatArgentinePhone(
  rawPhone?: string | null,
): string | null {
  if (!rawPhone) return null;

  let digits = rawPhone.replace(/\D/g, '');
  if (!digits) return null;

  if (digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  if (digits.startsWith('549') && digits.length >= 12) {
    return digits;
  }
  if (digits.startsWith('54') && !digits.startsWith('549')) {
    return `549${digits.slice(2)}`;
  }
  if (digits.length === 10) {
    return `549${digits}`;
  }
  return digits.length >= 10 ? digits : null;
}

export function buildWhatsAppRoutineUrl({
  nombre,
  apellido,
  telefono,
  rutinaDomiciliaria,
}: WhatsAppRoutineParams): string | null {
  const cleanPhone = formatArgentinePhone(telefono);
  const routine = rutinaDomiciliaria?.trim();
  if (!cleanPhone || !routine) return null;

  const fullName = `${nombre.trim()} ${apellido.trim()}`.trim();
  const message = `Hola ${fullName}, te comparto la sugerencia de rutina domiciliaria:\n\n${routine}`;

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

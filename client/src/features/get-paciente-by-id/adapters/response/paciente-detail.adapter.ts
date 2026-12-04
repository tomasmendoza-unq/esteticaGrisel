import type { PacienteDetail } from '../../domain/paciente-detail';
import type { PacienteApiResponse } from '../../../../shared/paciente-api-contract';

export type PacienteDetailApiDto = PacienteApiResponse;

export function toPacienteDetail(dto: PacienteDetailApiDto): PacienteDetail {
  const [nombre = '', ...apellido] = dto.nombreApellido.trim().split(/\s+/);
  const anamnesis = dto.anamnesis;

  return {
    id: dto.id,
    nombre,
    apellido: apellido.join(' '),
    nombreCompleto: dto.nombreApellido,
    telefono: dto.telefono,
    whatsappUrl: dto.whatsappUrl,
    email: dto.email ?? undefined,
    fechaNacimiento: dto.fechaNacimiento ?? undefined,
    ocupacion: dto.ocupacion ?? undefined,
    domicilio: dto.domicilio ?? undefined,
    profesionalTratante: dto.profesionalTratante ?? undefined,
    anamnesis: {
      antecedentesMedicos: anamnesis?.antecedentesMedicos ?? [],
      tomaMedicacion: anamnesis?.tomaMedicacion ?? false,
      detalleMedicacion: anamnesis?.detalleMedicacion ?? undefined,
      alergias: anamnesis?.alergias ?? [],
      detalleAlergias: anamnesis?.detalleAlergias ?? undefined,
      embarazoOLactancia: anamnesis?.embarazoOLactancia ?? false,
      usaMarcapasosOProtesisMetalicas:
        anamnesis?.usaMarcapasosOProtesisMetalicas ?? false,
      observacionesGenerales: anamnesis?.observacionesGenerales ?? undefined,
      tratamientosAnteriores: anamnesis?.tratamientosAnteriores ?? [],
      diabetes: anamnesis?.diabetes ?? false,
      cancer: anamnesis?.cancer ?? false,
      covid: anamnesis?.covid ?? false,
      secuelasCovid: anamnesis?.secuelasCovid ?? undefined,
      embarazo: anamnesis?.embarazo ?? false,
      lactancia: anamnesis?.lactancia ?? false,
      marcapasos: anamnesis?.marcapasos ?? false,
      enfermedadesHormonales: anamnesis?.enfermedadesHormonales ?? false,
      detalleEnfermedadesHormonales:
        anamnesis?.detalleEnfermedadesHormonales ?? undefined,
      anticonceptivos: anamnesis?.anticonceptivos ?? false,
      tieneImplantes: anamnesis?.tieneImplantes ?? false,
      detalleImplante: anamnesis?.detalleImplante ?? undefined,
      cirugias: anamnesis?.cirugias ?? [],
      tomaAlcohol: anamnesis?.tomaAlcohol ?? false,
      fuma: anamnesis?.fuma ?? false,
      tomaSol: anamnesis?.tomaSol ?? false,
    },
  };
}

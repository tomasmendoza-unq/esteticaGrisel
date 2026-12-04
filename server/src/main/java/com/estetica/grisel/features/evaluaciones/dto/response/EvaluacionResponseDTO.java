package com.estetica.grisel.features.evaluaciones.dto.response;

import com.estetica.grisel.features.evaluaciones.domain.BiotipoCutaneo;
import com.estetica.grisel.features.evaluaciones.domain.EscalaGlogau;
import com.estetica.grisel.features.evaluaciones.domain.EvaluacionCosmetologica;
import com.estetica.grisel.features.evaluaciones.domain.FototipoFitzpatrick;
import com.estetica.grisel.features.evaluaciones.domain.GradoAlteracion;
import com.estetica.grisel.features.evaluaciones.domain.GradoFlacidez;
import com.estetica.grisel.features.evaluaciones.domain.LesionCutanea;
import com.estetica.grisel.features.evaluaciones.domain.SensibilidadPiel;
import com.estetica.grisel.features.evaluaciones.domain.ZonaTratamiento;

import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public record EvaluacionResponseDTO(
        UUID id,
        UUID pacienteId,
        LocalDate fechaEvaluacion,
        FototipoFitzpatrick fototipo,
        EscalaGlogau escalaGlogau,
        BiotipoCutaneo biotipoCutaneo,
        GradoAlteracion gradoAlteracion,
        String detalleAlteracion,
        GradoFlacidez gradoFlacidez,
        List<ZonaTratamiento> zonasATratar,
        String observaciones,
        List<LesionCutanea> lesionesPiel,
        SensibilidadPiel sensibilidadPiel,
        List<String> objetivos
) {

    public static EvaluacionResponseDTO from(EvaluacionCosmetologica evaluacion) {
        return new EvaluacionResponseDTO(
                evaluacion.getId(),
                evaluacion.getPaciente().getId(),
                evaluacion.getFechaEvaluacion(),
                evaluacion.getFototipo(),
                evaluacion.getEscalaGlogau(),
                evaluacion.getBiotipoCutaneo(),
                evaluacion.getGradoAlteracion(),
                evaluacion.getDetalleAlteracion(),
                evaluacion.getGradoFlacidez(),
                List.copyOf(evaluacion.getZonasATratar()),
                evaluacion.getObservaciones(),
                evaluacion.getLesionesPiel() == null
                        ? List.of()
                        : List.copyOf(evaluacion.getLesionesPiel()),
                evaluacion.getSensibilidadPiel(),
                evaluacion.getObjetivos() == null
                        ? List.of()
                        : List.copyOf(evaluacion.getObjetivos())
        );
    }
}

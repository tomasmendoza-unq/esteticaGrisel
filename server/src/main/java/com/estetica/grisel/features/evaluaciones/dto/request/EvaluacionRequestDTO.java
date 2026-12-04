package com.estetica.grisel.features.evaluaciones.dto.request;

import com.estetica.grisel.features.evaluaciones.domain.BiotipoCutaneo;
import com.estetica.grisel.features.evaluaciones.domain.EscalaGlogau;
import com.estetica.grisel.features.evaluaciones.domain.EvaluacionCosmetologica;
import com.estetica.grisel.features.evaluaciones.domain.FototipoFitzpatrick;
import com.estetica.grisel.features.evaluaciones.domain.GradoAlteracion;
import com.estetica.grisel.features.evaluaciones.domain.GradoFlacidez;
import com.estetica.grisel.features.evaluaciones.domain.LesionCutanea;
import com.estetica.grisel.features.evaluaciones.domain.SensibilidadPiel;
import com.estetica.grisel.features.evaluaciones.domain.ZonaTratamiento;
import com.estetica.grisel.shared.annotations.BlankToNull;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;
import java.util.List;

public record EvaluacionRequestDTO(
        @PastOrPresent(message = "La fecha de evaluación no puede ser futura")
        LocalDate fechaEvaluacion,

        @NotNull(message = "El fototipo de Fitzpatrick es obligatorio")
        FototipoFitzpatrick fototipo,

        @NotNull(message = "La escala de Glogau es obligatoria")
        EscalaGlogau escalaGlogau,

        @NotNull(message = "El biotipo cutáneo es obligatorio")
        BiotipoCutaneo biotipoCutaneo,

        @NotNull(message = "El grado de alteración es obligatorio")
        GradoAlteracion gradoAlteracion,

        @Size(max = 500, message = "El detalle de alteración no puede superar 500 caracteres")
        @BlankToNull
        String detalleAlteracion,

        @NotNull(message = "El grado de flacidez es obligatorio")
        GradoFlacidez gradoFlacidez,

        @NotEmpty(message = "Debe seleccionar al menos una zona a tratar")
        List<@NotNull(message = "Las zonas seleccionadas no pueden ser nulas") ZonaTratamiento> zonasATratar,

        @BlankToNull
        String observaciones,

        List<@NotNull(message = "Las lesiones seleccionadas no pueden ser nulas") LesionCutanea> lesionesPiel,

        SensibilidadPiel sensibilidadPiel,

        List<@NotNull(message = "Los objetivos no pueden ser nulos") String> objetivos
) {

    public EvaluacionCosmetologica toModel() {
        return EvaluacionCosmetologica.builder()
                .fechaEvaluacion(fechaEvaluacion == null ? LocalDate.now() : fechaEvaluacion)
                .fototipo(fototipo)
                .escalaGlogau(escalaGlogau)
                .biotipoCutaneo(biotipoCutaneo)
                .gradoAlteracion(gradoAlteracion)
                .detalleAlteracion(detalleAlteracion)
                .gradoFlacidez(gradoFlacidez)
                .zonasATratar(zonasATratar == null ? null : List.copyOf(zonasATratar))
                .lesionesPiel(lesionesPiel == null ? List.of() : List.copyOf(lesionesPiel))
                .sensibilidadPiel(sensibilidadPiel)
                .objetivos(objetivos == null ? List.of() : List.copyOf(objetivos))
                .observaciones(observaciones)
                .build();
    }
}

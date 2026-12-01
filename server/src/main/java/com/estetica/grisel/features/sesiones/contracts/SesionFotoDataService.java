package com.estetica.grisel.features.sesiones.contracts;

import com.estetica.grisel.features.sesiones.domain.SesionFoto;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.UUID;

public interface SesionFotoDataService {

    SesionFoto upload(UUID sesionId, MultipartFile file, String etiqueta) throws IOException;

    void delete(UUID sesionId, UUID fotoId);
}

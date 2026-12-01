package com.estetica.grisel.features.sesiones.storage;

import org.junit.jupiter.api.Test;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.DeleteObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.ArgumentCaptor.forClass;

class CloudflareR2StorageServiceTest {

    @Test
    void subeAlBucketConfiguradoYDevuelveLaUrlPublica() {
        S3Client s3Client = mock(S3Client.class);
        CloudflareR2StorageService storage = new CloudflareR2StorageService(
                s3Client,
                "estetica-grisel-media",
                "https://pub.example.test/"
        );
        byte[] content = {1, 2, 3};
        var requestCaptor = forClass(PutObjectRequest.class);

        String url = storage.upload("pacientes/p/sesiones/s/f.webp", content, "image/webp");

        assertEquals("https://pub.example.test/pacientes/p/sesiones/s/f.webp", url);
        verify(s3Client).putObject(requestCaptor.capture(), any(RequestBody.class));
        assertEquals("estetica-grisel-media", requestCaptor.getValue().bucket());
        assertEquals("pacientes/p/sesiones/s/f.webp", requestCaptor.getValue().key());
        assertEquals("image/webp", requestCaptor.getValue().contentType());
    }

    @Test
    void eliminaObjetoPorBucketYObjectKey() {
        S3Client s3Client = mock(S3Client.class);
        CloudflareR2StorageService storage = new CloudflareR2StorageService(
                s3Client,
                "estetica-grisel-media",
                "https://pub.example.test"
        );
        var requestCaptor = forClass(DeleteObjectRequest.class);

        storage.delete("pacientes/p/sesiones/s/f.webp");

        verify(s3Client).deleteObject(requestCaptor.capture());
        assertEquals("estetica-grisel-media", requestCaptor.getValue().bucket());
        assertEquals("pacientes/p/sesiones/s/f.webp", requestCaptor.getValue().key());
    }
}

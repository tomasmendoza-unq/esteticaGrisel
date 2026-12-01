package com.estetica.grisel.core;

import com.estetica.grisel.features.sesiones.storage.MediaStorageService;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;

@TestConfiguration
public class TestMediaStorageConfiguration {

    @Bean
    MediaStorageService mediaStorageService() {
        return new MediaStorageService() {
            @Override
            public String upload(String objectKey, byte[] content, String contentType) {
                return "https://media.test/" + objectKey;
            }

            @Override
            public void delete(String objectKey) {
            }
        };
    }
}

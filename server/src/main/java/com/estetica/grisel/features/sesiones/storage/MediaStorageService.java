package com.estetica.grisel.features.sesiones.storage;

public interface MediaStorageService {

    String upload(String objectKey, byte[] content, String contentType);

    void delete(String objectKey);
}

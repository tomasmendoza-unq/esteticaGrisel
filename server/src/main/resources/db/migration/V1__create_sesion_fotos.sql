CREATE TABLE sesion_fotos (
    id UUID PRIMARY KEY,
    created_at TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    updated_at TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    sesion_id UUID NOT NULL,
    object_key VARCHAR(500) NOT NULL,
    url VARCHAR(700) NOT NULL,
    etiqueta VARCHAR(100),
    orden INTEGER NOT NULL DEFAULT 0,
    CONSTRAINT fk_sesion_fotos_sesion
        FOREIGN KEY (sesion_id)
        REFERENCES sesiones (id)
        ON DELETE CASCADE
);

CREATE INDEX idx_sesion_fotos_sesion_orden_created
    ON sesion_fotos (sesion_id, orden, created_at);

CREATE TABLE IF NOT EXISTS sesion_fotos (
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

CREATE INDEX IF NOT EXISTS idx_sesion_fotos_sesion_orden_created
    ON sesion_fotos (sesion_id, orden, created_at);

ALTER TABLE pacientes
    DROP COLUMN IF EXISTS dni;

ALTER TABLE pacientes
    ADD COLUMN IF NOT EXISTS domicilio VARCHAR(250);

ALTER TABLE evaluaciones_cosmetologicas
    ADD COLUMN IF NOT EXISTS lesiones_piel JSONB,
    ADD COLUMN IF NOT EXISTS sensibilidad_piel VARCHAR(30),
    ADD COLUMN IF NOT EXISTS objetivos JSONB;

ALTER TABLE evaluaciones_cosmetologicas
    DROP CONSTRAINT IF EXISTS evaluaciones_cosmetologicas_biotipo_cutaneo_check;

ALTER TABLE evaluaciones_cosmetologicas
    ADD CONSTRAINT evaluaciones_cosmetologicas_biotipo_cutaneo_check
    CHECK (biotipo_cutaneo IN (
        'EUDERMICA',
        'SECA_HIDRATADA',
        'SECA_ALIPICA',
        'SECA_DESHIDRATADA',
        'SEBORREICA_HIDRATADA',
        'SEBORREICA_DESHIDRATADA',
        'GRASA_SEBORREICA',
        'GRASA_DESHIDRATADA',
        'GRASA_ASFICTICA',
        'MIXTA',
        'SENSIBLE'
    ));

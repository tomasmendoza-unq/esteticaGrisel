ALTER TABLE pacientes
    ADD COLUMN IF NOT EXISTS domicilio VARCHAR(250);

ALTER TABLE evaluaciones_cosmetologicas
    ADD COLUMN IF NOT EXISTS lesiones_piel JSONB,
    ADD COLUMN IF NOT EXISTS sensibilidad_piel VARCHAR(30),
    ADD COLUMN IF NOT EXISTS objetivos JSONB;

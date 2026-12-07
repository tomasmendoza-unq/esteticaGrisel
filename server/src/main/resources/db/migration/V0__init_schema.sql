CREATE TABLE IF NOT EXISTS pacientes (
    id UUID PRIMARY KEY,
    created_at TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    updated_at TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    nombre_apellido VARCHAR(150) NOT NULL,
    fecha_nacimiento DATE,
    telefono VARCHAR(30) NOT NULL,
    email VARCHAR(150),
    ocupacion VARCHAR(120),
    domicilio VARCHAR(250),
    profesional_tratante VARCHAR(120),
    anamnesis JSONB,
    activo BOOLEAN NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_pacientes_nombre
    ON pacientes (nombre_apellido);

CREATE TABLE IF NOT EXISTS evaluaciones_cosmetologicas (
    id UUID PRIMARY KEY,
    created_at TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    updated_at TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    paciente_id UUID NOT NULL,
    fecha_evaluacion DATE NOT NULL,
    fototipo VARCHAR(255) NOT NULL,
    escala_glogau VARCHAR(255) NOT NULL,
    biotipo_cutaneo VARCHAR(255) NOT NULL,
    grado_alteracion VARCHAR(255) NOT NULL,
    detalle_alteracion VARCHAR(500),
    grado_flacidez VARCHAR(255) NOT NULL,
    zonas_a_tratar JSONB NOT NULL,
    lesiones_piel JSONB,
    sensibilidad_piel VARCHAR(30),
    objetivos JSONB,
    observaciones TEXT,
    CONSTRAINT fk_evaluaciones_paciente
        FOREIGN KEY (paciente_id) REFERENCES pacientes (id),
    CONSTRAINT evaluaciones_cosmetologicas_fototipo_check
        CHECK (fototipo IN ('TIPO_I', 'TIPO_II', 'TIPO_III', 'TIPO_IV', 'TIPO_V', 'TIPO_VI')),
    CONSTRAINT evaluaciones_cosmetologicas_escala_glogau_check
        CHECK (escala_glogau IN ('GRADO_I', 'GRADO_II', 'GRADO_III', 'GRADO_IV')),
    CONSTRAINT evaluaciones_cosmetologicas_biotipo_cutaneo_check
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
        )),
    CONSTRAINT evaluaciones_cosmetologicas_grado_alteracion_check
        CHECK (grado_alteracion IN ('SIN_ALTERACION', 'LEVE', 'MODERADO', 'SEVERO')),
    CONSTRAINT evaluaciones_cosmetologicas_grado_flacidez_check
        CHECK (grado_flacidez IN ('SIN_FLACIDEZ', 'LEVE', 'MODERADA', 'SEVERA'))
);

CREATE INDEX IF NOT EXISTS idx_evaluaciones_paciente_fecha
    ON evaluaciones_cosmetologicas (paciente_id, fecha_evaluacion);

CREATE TABLE IF NOT EXISTS sesiones (
    id UUID PRIMARY KEY,
    created_at TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    updated_at TIMESTAMP WITHOUT TIME ZONE NOT NULL,
    paciente_id UUID NOT NULL,
    fecha_sesion DATE NOT NULL,
    procedimientos_realizados TEXT NOT NULL,
    productos_aplicados TEXT,
    sugerencias_domiciliarias TEXT,
    observaciones TEXT,
    CONSTRAINT fk_sesiones_paciente
        FOREIGN KEY (paciente_id) REFERENCES pacientes (id)
);

CREATE INDEX IF NOT EXISTS idx_sesiones_paciente_fecha_creacion
    ON sesiones (paciente_id, fecha_sesion, created_at);

-- Script SQL para crear usuarios iniciales en Supabase
-- Ejecuta este script en el SQL Editor de Supabase
-- NOTA: La tabla tiene el campo "user" (no "rol")

-- Crear usuario Administrador
-- Si la tabla tiene el campo "user" (varchar)
INSERT INTO "Usuarios" (correo, password, "user", nombre)
VALUES ('admin@admin.com', '123', 'admin', 'Administrador')
ON CONFLICT (correo) DO UPDATE 
SET password = EXCLUDED.password, 
    "user" = EXCLUDED."user",
    nombre = EXCLUDED.nombre;

-- Crear usuario Cajera
INSERT INTO "Usuarios" (correo, password, "user", nombre)
VALUES ('cajera@caja.com', '123', 'cajera', 'Cajera')
ON CONFLICT (correo) DO UPDATE 
SET password = EXCLUDED.password, 
    "user" = EXCLUDED."user",
    nombre = EXCLUDED.nombre;

-- Verificar que se crearon correctamente
SELECT id, correo, "user", nombre FROM "Usuarios" 
WHERE correo IN ('admin@admin.com', 'cajera@caja.com');


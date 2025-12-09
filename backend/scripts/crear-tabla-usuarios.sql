-- Script SQL para crear la tabla Usuarios en Supabase
-- Ejecuta este script en el SQL Editor de Supabase

-- Crear la tabla Usuarios si no existe
CREATE TABLE IF NOT EXISTS "Usuarios" (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  correo TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  rol TEXT NOT NULL CHECK (rol IN ('admin', 'cajera')),
  nombre TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Crear índice para búsquedas rápidas por correo
CREATE INDEX IF NOT EXISTS idx_usuarios_correo ON "Usuarios"(correo);

-- Comentarios en las columnas
COMMENT ON TABLE "Usuarios" IS 'Tabla de usuarios del sistema';
COMMENT ON COLUMN "Usuarios".correo IS 'Correo electrónico del usuario (único)';
COMMENT ON COLUMN "Usuarios".password IS 'Contraseña del usuario';
COMMENT ON COLUMN "Usuarios".rol IS 'Rol del usuario: admin o cajera';
COMMENT ON COLUMN "Usuarios".nombre IS 'Nombre completo del usuario';


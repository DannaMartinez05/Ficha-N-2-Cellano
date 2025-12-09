# 📋 ORGANIZACIÓN DEL PROYECTO - Frontend y Backend con Supabase

## 🗄️ ESTRUCTURA DE LA BASE DE DATOS

### Tabla: `Usuarios`

| Columna | Tipo | Descripción |
|---------|------|-------------|
| `id` | int8 | ID único (auto-increment) |
| `correo` | varchar | Correo electrónico (único) |
| `password` | varchar | Contraseña del usuario |
| `user` | varchar | Nombre de usuario/rol (ej: "admin", "cajera") |
| `nombre` | varchar (opcional) | Nombre completo del usuario |

**Nota importante:** El campo `user` se usa para determinar el rol:
- Si contiene "admin" → rol = "admin"
- Si contiene "cajera" o "cajero" → rol = "cajera"

---

## 🔧 BACKEND - Estructura y Endpoints

### Archivos principales:
- `backend/index.js` - Servidor Express
- `backend/db.js` - Conexión a Supabase
- `backend/routes/users.js` - Rutas de usuarios
- `backend/routes/admin.js` - Rutas de administrador
- `backend/routes/cajera.js` - Rutas de cajera
- `backend/routes/init.js` - Inicialización de usuarios

### Endpoints disponibles:

#### Usuarios
- `GET /users` - Obtener todos los usuarios
- `POST /users/login` - Login de usuario
- `POST /users` - Crear nuevo usuario

#### Inicialización
- `POST /init/usuarios` - Crear usuarios admin y cajera por defecto

#### Admin
- `GET /admin/asistencias` - Obtener asistencias

#### Cajera
- `POST /cajera/verificar` - Verificar huella

---

## 🎨 FRONTEND - Estructura

### Archivos principales:
- `frontend/src/App.jsx` - Componente principal con rutas
- `frontend/src/components/Login.jsx` - Componente de login
- `frontend/src/components/Cajera/CajeraDashboard.jsx` - Dashboard de cajera
- `frontend/src/components/Cajera/VerificacionHuella.jsx` - Verificación de huella
- `frontend/src/hooks/useAuth.js` - Hook de autenticación
- `frontend/src/services/authService.js` - Servicio de autenticación

### Rutas:
- `/` - Login
- `/admin` - Dashboard de administrador
- `/cajera` - Dashboard de cajera
- `/cajera/verificar` - Verificación de huella

---

## 👥 USUARIOS POR DEFECTO

### Usuario Administrador
- **Correo**: `admin@admin.com`
- **Contraseña**: `123`
- **User**: `admin`
- **Rol**: `admin` (determinado automáticamente)

### Usuario Cajera
- **Correo**: `cajera@caja.com`
- **Contraseña**: `123`
- **User**: `cajera`
- **Rol**: `cajera` (determinado automáticamente)

---

## 🚀 CÓMO CREAR LOS USUARIOS

### Opción 1: Script de Node.js (Recomendado)

```bash
cd backend
npm run crear-usuarios
```

Este script:
- Crea los usuarios admin y cajera
- Si ya existen, los actualiza
- Muestra un resumen de los usuarios creados

### Opción 2: Endpoint API

```bash
POST http://localhost:3001/init/usuarios
```

O usando curl:
```bash
curl -X POST http://localhost:3001/init/usuarios
```

### Opción 3: SQL en Supabase

Ve a Supabase → SQL Editor y ejecuta:

```sql
-- Crear usuario Admin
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
```

### Opción 4: Desde el Dashboard de Supabase

1. Ve a Supabase → Table Editor → Usuarios
2. Click en "Insert row"
3. Completa los campos:
   - correo: `admin@admin.com`
   - password: `123`
   - user: `admin`
   - nombre: `Administrador`
4. Repite para cajera

---

## ✅ VERIFICACIÓN

### 1. Verificar conexión con Supabase
```bash
cd backend
npm run verificar
```

### 2. Verificar usuarios creados
```bash
# Desde el navegador o Postman
GET http://localhost:3001/users
```

### 3. Probar login
- Abre el frontend
- Intenta hacer login con:
  - Admin: `admin@admin.com` / `123`
  - Cajera: `cajera@caja.com` / `123`

---

## 🔄 FLUJO DE AUTENTICACIÓN

1. Usuario ingresa correo y contraseña en el frontend
2. Frontend envía POST a `/users/login`
3. Backend busca usuario en Supabase por correo y password
4. Backend determina el rol basado en el campo `user`:
   - Si `user` contiene "admin" → rol = "admin"
   - Si `user` contiene "cajera" → rol = "cajera"
5. Backend retorna el usuario con el rol
6. Frontend redirige según el rol:
   - `admin` → `/admin`
   - `cajera` → `/cajera`

---

## 📝 NOTAS IMPORTANTES

1. **Campo `user` vs `rol`**: La tabla usa `user` para almacenar el nombre/rol, y el backend determina el rol automáticamente.

2. **Case-sensitive**: El nombre de la tabla puede ser "Usuarios" o "usuarios". El código intenta ambos automáticamente.

3. **Seguridad**: En producción, las contraseñas deben estar hasheadas (bcrypt, argon2, etc.). Actualmente están en texto plano solo para desarrollo.

4. **Variables de entorno**: Asegúrate de tener el archivo `.env` en la carpeta `backend` con las credenciales de Supabase.

---

## 🐛 SOLUCIÓN DE PROBLEMAS

### Error: "Faltan las variables de entorno"
- Crea el archivo `.env` en `backend/`
- Ver instrucciones en `backend/CREAR_ENV.md`

### Error: "Credenciales incorrectas"
- Verifica que el usuario exista en Supabase
- Verifica que el correo y password coincidan exactamente

### Error: "Error al consultar la base de datos"
- Verifica que la tabla "Usuarios" exista en Supabase
- Verifica los permisos de la tabla en Supabase


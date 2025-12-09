# 📝 INSTRUCCIONES PARA CREAR USUARIOS EN SUPABASE

## 🗄️ PASO 1: Crear la Tabla en Supabase

### 1.1. Accede a tu proyecto de Supabase
1. Ve a https://supabase.com
2. Inicia sesión y selecciona tu proyecto
3. Ve a la sección **"Table Editor"** en el menú lateral

### 1.2. Crear la tabla "Usuarios"
1. Haz clic en **"New Table"**
2. Nombre de la tabla: `Usuarios`
3. Agrega las siguientes columnas:

| Nombre Columna | Tipo | Configuración |
|---------------|------|---------------|
| `id` | `uuid` | Primary Key, Default: `gen_random_uuid()` |
| `correo` | `text` | Not Null, Unique |
| `password` | `text` | Not Null |
| `rol` | `text` | Not Null (valores: "admin" o "cajera") |
| `nombre` | `text` | Nullable |
| `created_at` | `timestamp` | Default: `now()` |

4. Haz clic en **"Save"**

---

## 👤 PASO 2: Crear Usuarios

Tienes **3 opciones** para crear usuarios:

### **OPCIÓN A: Crear usuarios desde Supabase Dashboard (Más fácil)**

1. Ve a **"Table Editor"** → Selecciona la tabla **"Usuarios"**
2. Haz clic en **"Insert row"** o **"Insert"**
3. Completa los campos:
   - **correo**: `admin@admin.com`
   - **password**: `123` (o la contraseña que quieras)
   - **rol**: `admin`
   - **nombre**: `Administrador`
4. Haz clic en **"Save"**

Repite para crear un usuario cajera:
- **correo**: `cajera@caja.com`
- **password**: `123`
- **rol**: `cajera`
- **nombre**: `Cajera`

---

### **OPCIÓN B: Crear usuarios usando SQL en Supabase**

1. Ve a **"SQL Editor"** en Supabase
2. Ejecuta este SQL:

```sql
-- Crear usuario Admin
INSERT INTO "Usuarios" (correo, password, rol, nombre)
VALUES ('admin@admin.com', '123', 'admin', 'Administrador');

-- Crear usuario Cajera
INSERT INTO "Usuarios" (correo, password, rol, nombre)
VALUES ('cajera@caja.com', '123', 'cajera', 'Cajera');
```

3. Haz clic en **"Run"**

---

### **OPCIÓN C: Crear usuarios usando el API del Backend**

Puedes crear usuarios haciendo una petición POST al endpoint:

```bash
POST http://localhost:3001/users
Content-Type: application/json

{
  "correo": "admin@admin.com",
  "password": "123",
  "rol": "admin",
  "nombre": "Administrador"
}
```

**Ejemplo usando curl:**
```bash
curl -X POST http://localhost:3001/users \
  -H "Content-Type: application/json" \
  -d '{
    "correo": "admin@admin.com",
    "password": "123",
    "rol": "admin",
    "nombre": "Administrador"
  }'
```

**Ejemplo usando Postman o Thunder Client:**
- URL: `http://localhost:3001/users`
- Method: `POST`
- Headers: `Content-Type: application/json`
- Body (JSON):
```json
{
  "correo": "cajera@caja.com",
  "password": "123",
  "rol": "cajera",
  "nombre": "Cajera"
}
```

---

## 🔐 USUARIOS DE PRUEBA RECOMENDADOS

### Usuario Administrador:
- **Correo**: `admin@admin.com`
- **Contraseña**: `123`
- **Rol**: `admin`

### Usuario Cajera:
- **Correo**: `cajera@caja.com`
- **Contraseña**: `123`
- **Rol**: `cajera`

---

## ✅ VERIFICAR QUE FUNCIONA

1. Asegúrate de que el backend esté corriendo (`npm run dev` en la carpeta backend)
2. Abre el frontend en el navegador
3. Intenta hacer login con:
   - Correo: `admin@admin.com`
   - Contraseña: `123`

Si todo está bien configurado, deberías poder iniciar sesión y ser redirigido al dashboard correspondiente.

---

## 🔒 IMPORTANTE: Seguridad

⚠️ **Nota de Seguridad**: En producción, NUNCA almacenes contraseñas en texto plano. Debes:
1. Usar hash de contraseñas (bcrypt, argon2, etc.)
2. Implementar autenticación JWT
3. Usar HTTPS
4. Validar y sanitizar inputs

Para desarrollo y pruebas, está bien usar texto plano, pero **NO** lo uses en producción.

---

## 🐛 SOLUCIÓN DE PROBLEMAS

### Error: "relation 'Usuarios' does not exist"
- La tabla no existe en Supabase
- Crea la tabla siguiendo el PASO 1

### Error: "Credenciales incorrectas"
- Verifica que el usuario exista en Supabase
- Verifica que el correo y contraseña coincidan exactamente (case-sensitive)

### Error: "Error al obtener usuarios"
- Verifica que el archivo `.env` tenga las credenciales correctas de Supabase
- Verifica que el backend esté corriendo
- Revisa la consola del backend para ver errores específicos


# 🔍 GUÍA DE DEBUG PARA EL LOGIN

## 🚨 Si el login no funciona, sigue estos pasos:

### PASO 1: Verificar que el backend esté corriendo

```powershell
cd backend
npm run dev
```

Deberías ver:
```
✅ Base de datos Supabase conectada
Servidor backend corriendo en http://localhost:3001
```

### PASO 2: Verificar usuarios en la base de datos

Abre en tu navegador:
```
http://localhost:3001/debug/usuarios
```

Esto te mostrará:
- Todos los usuarios en la base de datos
- La estructura de los campos
- Si hay algún error

### PASO 3: Probar login específico

Puedes probar un login específico haciendo POST a:
```
http://localhost:3001/debug/test-login
```

Con este body (usando Postman, Thunder Client, o curl):
```json
{
  "correo": "prueba@correo.com",
  "password": "12345"
}
```

### PASO 4: Revisar logs del backend

Cuando intentas hacer login, el backend mostrará en la consola:
- 🔐 Intento de login
- 📊 Resultado de consulta
- 👤 Usuario encontrado
- ✅ Rol determinado

Si ves errores, compártelos.

### PASO 5: Verificar estructura de la tabla

La tabla debe tener estos campos:
- `id` (int8 o uuid)
- `correo` (varchar/text)
- `password` (varchar/text)
- `user` (varchar/text) - Este campo determina el rol

### PASO 6: Verificar usuarios en Supabase

1. Ve a Supabase → Table Editor → Usuarios
2. Verifica que existan usuarios con:
   - El correo que estás usando
   - La contraseña correcta
   - El campo `user` con valor "admin" o "cajera"

## 🔧 SOLUCIONES COMUNES

### Error: "Credenciales incorrectas"
- Verifica que el correo y password coincidan EXACTAMENTE (case-sensitive)
- Verifica en Supabase que el usuario exista

### Error: "Error al consultar la base de datos"
- Verifica que la tabla se llame "Usuarios" o "usuarios"
- Verifica los permisos de la tabla en Supabase
- Verifica que el archivo `.env` tenga las credenciales correctas

### Error: "No se pudo obtener"
- Verifica que el backend esté corriendo
- Verifica la consola del navegador (F12) para ver el error exacto
- Verifica la consola del backend para ver errores de Supabase

## 📝 CREAR USUARIOS MANUALMENTE

Si necesitas crear usuarios manualmente en Supabase:

1. Ve a Supabase → Table Editor → Usuarios
2. Click en "Insert row"
3. Completa:
   - `correo`: `admin@admin.com`
   - `password`: `123`
   - `user`: `admin` (esto determina que sea admin)
   - `nombre`: `Administrador` (opcional)

Para cajera:
- `correo`: `cajera@caja.com`
- `password`: `123`
- `user`: `cajera` (esto determina que sea cajera)
- `nombre`: `Cajera` (opcional)

## 🎯 IMPORTANTE

El campo `user` es el que determina el rol:
- Si `user` = "admin" → rol = "admin"
- Si `user` = "cajera" → rol = "cajera"
- Si `user` contiene "admin" → rol = "admin"
- Si `user` contiene "cajera" → rol = "cajera"


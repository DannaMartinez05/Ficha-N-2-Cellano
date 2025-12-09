# 🔧 SOLUCIÓN: "No se pudo conectar con el servidor"

## ❌ Error que estás viendo:
"No se pudo conectar con el servidor. Verifica que el backend esté corriendo en http://localhost:3001"

## ✅ SOLUCIÓN PASO A PASO

### PASO 1: Verificar que el backend esté corriendo

1. Abre una terminal PowerShell
2. Navega a la carpeta backend:
```powershell
cd "C:\Users\jimen\Desktop\Reto de la gobernacion\backend"
```

3. Inicia el servidor:
```powershell
npm run dev
```

4. Deberías ver estos mensajes:
```
✅ Base de datos Supabase conectada
🔗 URL: https://ztsykzbdlqyejzqydvcz.supabase.co...
Servidor backend corriendo en http://localhost:3001
Endpoint de prueba: http://localhost:3001/test
```

**⚠️ IMPORTANTE:** Si ves un error sobre variables de entorno, necesitas crear el archivo `.env` (ver PASO 2)

---

### PASO 2: Verificar archivo .env

El backend necesita el archivo `.env` con las credenciales de Supabase.

1. Ve a la carpeta `backend`
2. Verifica que exista un archivo llamado `.env` (sin extensión)
3. Si NO existe, créalo con este contenido:

```
SUPABASE_URL=https://ztsykzbdlqyejzqydvcz.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp0c3lremJkbHF5ZWp6cXlkdmN6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0MTU1OTEsImV4cCI6MjA3ODk5MTU5MX0.pfCQzpgqNlwhlWIWB6cDSqFXdpnvZClNX27Nmaw0jK8
```

4. Guarda el archivo
5. Reinicia el backend (Ctrl+C y luego `npm run dev`)

---

### PASO 3: Probar la conexión del backend

Con el backend corriendo, abre en tu navegador:
```
http://localhost:3001/test
```

Deberías ver un mensaje de éxito. Si ves un error, el problema está en la conexión con Supabase.

---

### PASO 4: Verificar que el frontend esté usando la URL correcta

El frontend debe apuntar a `http://localhost:3001`. Verifica en:
- `frontend/src/services/authService.js` - Debe tener `const API_URL = "http://localhost:3001";`

---

### PASO 5: Verificar que ambos servidores estén corriendo

Necesitas **DOS terminales** abiertas:

**Terminal 1 - Backend:**
```powershell
cd "C:\Users\jimen\Desktop\Reto de la gobernacion\backend"
npm run dev
```

**Terminal 2 - Frontend:**
```powershell
cd "C:\Users\jimen\Desktop\Reto de la gobernacion\Reto de la gobernacion\frontend"
npm run dev
```

---

### PASO 6: Verificar en el navegador

1. Abre el frontend (normalmente `http://localhost:5173`)
2. Abre las herramientas de desarrollador (F12)
3. Ve a la pestaña "Console"
4. Intenta hacer login
5. Revisa los mensajes de error en la consola

---

## 🔍 VERIFICACIONES ADICIONALES

### Verificar que el puerto 3001 no esté ocupado

Si el puerto 3001 está ocupado, verás un error al iniciar el backend. Soluciones:

1. Cerrar otros programas que usen el puerto 3001
2. Cambiar el puerto en `backend/index.js` (línea 16) a otro puerto (ej: 3002)
3. Actualizar `API_URL` en el frontend al nuevo puerto

### Verificar firewall/antivirus

A veces el firewall bloquea las conexiones. Prueba:
1. Desactivar temporalmente el firewall
2. O agregar una excepción para Node.js

---

## 📝 CHECKLIST RÁPIDO

- [ ] Backend corriendo en terminal (ver mensaje "Servidor backend corriendo")
- [ ] Archivo `.env` existe en `backend/`
- [ ] Frontend corriendo en otra terminal
- [ ] `http://localhost:3001/test` funciona en el navegador
- [ ] No hay errores en la consola del backend
- [ ] No hay errores en la consola del navegador (F12)

---

## 🆘 SI NADA FUNCIONA

1. **Comparte estos logs:**
   - Lo que aparece en la terminal del backend cuando lo inicias
   - Lo que aparece en la consola del navegador (F12 → Console)
   - El resultado de `http://localhost:3001/test`

2. **Verifica manualmente:**
   - ¿El backend inicia sin errores?
   - ¿Puedes acceder a `http://localhost:3001/test` en el navegador?
   - ¿Qué mensaje exacto ves en la pantalla de login?


# Solución: Error de Conexión con Puerto 3001

## Problema
El frontend no puede conectarse al backend en el puerto 3001.

## Soluciones Paso a Paso

### 1. Verificar que el Backend esté Corriendo

**Abre una terminal PowerShell y ejecuta:**

```powershell
cd "C:\Users\jimen\Desktop\Reto de la gobernacion\backend"
npm run dev
```

**Deberías ver:**
```
Servidor backend corriendo en http://localhost:3001
Endpoint de prueba: http://localhost:3001/test
```

### 2. Verificar que el Puerto 3001 esté Disponible

**En otra terminal PowerShell, ejecuta:**

```powershell
netstat -ano | findstr :3001
```

Si ves algo como:
```
TCP    0.0.0.0:3001           0.0.0.0:0              LISTENING       12345
```

El puerto está en uso. Si el PID (último número) no corresponde a tu proceso de Node, puede haber un conflicto.

### 3. Probar el Backend Directamente

**Abre tu navegador y ve a:**
- http://localhost:3001/
- Deberías ver: `{"message":"Backend funcionando correctamente"...}`

Si esto no funciona, el backend no está corriendo correctamente.

### 4. Verificar Variables de Entorno

**Asegúrate de que el archivo `.env` existe en la carpeta `backend`:**

```powershell
cd "C:\Users\jimen\Desktop\Reto de la gobernacion\backend"
Get-Content .env
```

**Debería contener:**
```
SUPABASE_URL=https://ztsykzbdlqyejzqydvcz.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 5. Verificar CORS en el Backend

El backend ya está configurado para permitir todas las conexiones en desarrollo. Si sigue habiendo problemas, verifica que `backend/index.js` tenga:

```javascript
app.use(cors({
  origin: true, // Permitir todos los orígenes en desarrollo
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"]
}));
```

### 6. Reiniciar el Frontend

**Detén el frontend (Ctrl+C) y vuelve a iniciarlo:**

```powershell
cd "C:\Users\jimen\Desktop\Reto de la gobernacion\frontend"
npm run dev
```

### 7. Verificar en la Consola del Navegador

**Abre las herramientas de desarrollador (F12) y ve a la pestaña Console.**

Deberías ver mensajes como:
- `🔍 Verificando conexión con backend en: http://localhost:3001`
- `✅ Backend conectado: {...}`

Si ves errores, compártelos para diagnosticar mejor.

### 8. Probar con curl (si tienes Git Bash o WSL)

```bash
curl http://localhost:3001/
```

Debería devolver el JSON del backend.

## Errores Comunes y Soluciones

### Error: "Failed to fetch" o "ERR_CONNECTION_REFUSED"
- **Causa:** El backend no está corriendo
- **Solución:** Inicia el backend con `npm run dev` en la carpeta backend

### Error: "CORS policy"
- **Causa:** Problema de CORS (aunque ya está configurado)
- **Solución:** Verifica que el backend tenga la configuración de CORS correcta

### Error: "Timeout"
- **Causa:** El backend está muy lento o no responde
- **Solución:** Verifica que el backend esté funcionando correctamente

### Error: Puerto ya en uso
- **Causa:** Otra aplicación está usando el puerto 3001
- **Solución:** 
  ```powershell
  # Encontrar el proceso
  netstat -ano | findstr :3001
  # Matar el proceso (reemplaza PID con el número que encuentres)
  taskkill /PID <PID> /F
  ```

## Checklist de Verificación

- [ ] Backend corriendo en puerto 3001
- [ ] Archivo `.env` existe en `backend/`
- [ ] Variables de entorno configuradas correctamente
- [ ] Frontend corriendo en puerto 5173
- [ ] Navegador puede acceder a http://localhost:3001/
- [ ] Consola del navegador muestra mensajes de conexión
- [ ] No hay errores de CORS en la consola

## Si Nada Funciona

1. **Reinicia ambos servidores:**
   - Detén frontend y backend (Ctrl+C)
   - Inicia backend primero
   - Luego inicia frontend

2. **Limpia la caché del navegador:**
   - Presiona Ctrl+Shift+Delete
   - Selecciona "Caché" y "Cookies"
   - Limpia y recarga la página

3. **Verifica el firewall:**
   - Asegúrate de que Windows Firewall no esté bloqueando Node.js

4. **Prueba en otro navegador:**
   - Chrome, Firefox, Edge


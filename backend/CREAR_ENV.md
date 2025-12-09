# 🔧 CREAR ARCHIVO .env EN BACKEND

## ⚠️ IMPORTANTE: El archivo .env es necesario para que funcione la conexión con Supabase

## 📝 PASO 1: Crear el archivo .env

1. Ve a la carpeta `backend`
2. Crea un archivo llamado `.env` (sin extensión, solo `.env`)
3. Agrega este contenido:

```
SUPABASE_URL=https://ztsykzbdlqyejzqydvcz.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp0c3lremJkbHF5ZWp6cXlkdmN6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0MTU1OTEsImV4cCI6MjA3ODk5MTU5MX0.pfCQzpgqNlwhlWIWB6cDSqFXdpnvZClNX27Nmaw0jK8
```

## 🖥️ Cómo crear el archivo en Windows:

### Opción 1: Desde el Explorador de Archivos
1. Abre la carpeta `backend`
2. Click derecho → Nuevo → Documento de texto
3. Nómbralo `.env` (incluye el punto al inicio)
4. Windows te preguntará si quieres cambiar la extensión, di que SÍ
5. Abre el archivo y pega el contenido de arriba
6. Guarda

### Opción 2: Desde PowerShell
```powershell
cd "C:\Users\jimen\Desktop\Reto de la gobernacion\backend"
@"
SUPABASE_URL=https://ztsykzbdlqyejzqydvcz.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp0c3lremJkbHF5ZWp6cXlkdmN6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0MTU1OTEsImV4cCI6MjA3ODk5MTU5MX0.pfCQzpgqNlwhlWIWB6cDSqFXdpnvZClNX27Nmaw0jK8
"@ | Out-File -FilePath ".env" -Encoding utf8
```

### Opción 3: Desde VS Code
1. Abre la carpeta `backend` en VS Code
2. Click en "Nuevo archivo"
3. Nómbralo `.env`
4. Pega el contenido
5. Guarda

## ✅ PASO 2: Verificar que funciona

Después de crear el archivo, ejecuta en la terminal del backend:

```bash
node verificar-conexion.js
```

Deberías ver:
```
✅ Variables de entorno encontradas
✅ Conexión exitosa!
```

## 🚀 PASO 3: Reiniciar el servidor

Después de crear el `.env`, reinicia el servidor backend:

```bash
# Detén el servidor (Ctrl+C)
# Luego inícialo de nuevo:
npm run dev
```

Ahora deberías ver:
```
✅ Base de datos Supabase conectada
Servidor backend corriendo en http://localhost:3001
```


# 🚀 INSTRUCCIONES PARA EJECUTAR EL PROYECTO

## 📋 Requisitos Previos
- Node.js instalado (versión 18 o superior)
- npm (viene con Node.js)

## 🔧 PASO 1: Configurar el Backend

### 1.1. Abrir una terminal PowerShell y navegar al backend:
```powershell
cd "C:\Users\jimen\Desktop\Reto de la gobernacion\backend"
```

### 1.2. Instalar dependencias (si no están instaladas):
```powershell
npm install
```

### 1.3. Verificar que existe el archivo .env:
El archivo `.env` debe contener:
```
SUPABASE_URL=https://ztsykzbdlqyejzqydvcz.supabase.co
SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp0c3lremJkbHF5ZWp6cXlkdmN6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM0MTU1OTEsImV4cCI6MjA3ODk5MTU5MX0.pfCQzpgqNlwhlWIWB6cDSqFXdpnvZClNX27Nmaw0jK8
```

### 1.4. Iniciar el servidor backend:
```powershell
npm run dev
```

**✅ Deberías ver:** `Servidor backend corriendo en http://localhost:3001`

---

## 🎨 PASO 2: Configurar el Frontend

### 2.1. Abrir OTRA terminal PowerShell (dejar la del backend corriendo) y navegar al frontend:
```powershell
cd "C:\Users\jimen\Desktop\Reto de la gobernacion\Reto de la gobernacion\frontend"
```

### 2.2. Instalar dependencias (si no están instaladas):
```powershell
npm install
```

### 2.3. Iniciar el servidor de desarrollo:
```powershell
npm run dev
```

**✅ Deberías ver:** Una URL como `http://localhost:5173` (o similar)

---

## 🌐 PASO 3: Abrir la Aplicación

1. Abre tu navegador web
2. Ve a la URL que te mostró Vite (normalmente `http://localhost:5173`)
3. Deberías ver la página de Login

---

## 📝 Resumen de Comandos

### Terminal 1 (Backend):
```powershell
cd "C:\Users\jimen\Desktop\Reto de la gobernacion\backend"
npm install
npm run dev
```

### Terminal 2 (Frontend):
```powershell
cd "C:\Users\jimen\Desktop\Reto de la gobernacion\Reto de la gobernacion\frontend"
npm install
npm run dev
```

---

## ⚠️ IMPORTANTE

- **Mantén ambas terminales abiertas** mientras uses la aplicación
- El backend debe estar corriendo en el puerto **3001**
- El frontend se ejecutará en el puerto **5173** (o el que Vite asigne)
- Si hay errores, verifica que:
  - Node.js esté instalado: `node --version`
  - Las dependencias estén instaladas en ambas carpetas
  - El archivo `.env` exista en la carpeta `backend`

---

## 🐛 Solución de Problemas

### Error: "Cannot find module"
```powershell
# Ejecuta en la carpeta correspondiente:
npm install
```

### Error: "Port already in use"
- Cierra otros procesos que usen los puertos 3001 o 5173
- O cambia el puerto en los archivos de configuración

### Error de conexión con Supabase
- Verifica que el archivo `.env` tenga las credenciales correctas
- Verifica que las tablas existan en Supabase


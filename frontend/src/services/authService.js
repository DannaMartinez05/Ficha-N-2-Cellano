// URL del backend - Ajusta si es necesario
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

// Función para verificar que el backend esté disponible
export const verificarBackend = async () => {
  try {
    console.log("🔍 Verificando conexión con backend en:", API_URL);
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);
    
    try {
      const response = await fetch(`${API_URL}/`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json"
        },
        signal: controller.signal,
        mode: 'cors'
      });
      
      clearTimeout(timeoutId);
      
      if (response.ok) {
        const data = await response.json();
        console.log("✅ Backend conectado:", data);
        return true;
      } else {
        console.warn("⚠️ Backend respondió con status:", response.status);
        return false;
      }
    } catch (fetchError) {
      clearTimeout(timeoutId);
      throw fetchError;
    }
  } catch (error) {
    if (error.name === 'AbortError') {
      console.error("❌ Timeout: El backend no respondió en 3 segundos");
      console.error("💡 Asegúrate de que el backend esté corriendo:");
      console.error("   cd backend");
      console.error("   npm run dev");
    } else if (error.message && (
      error.message.includes("Failed to fetch") || 
      error.message.includes("NetworkError") || 
      error.message.includes("ERR_CONNECTION_REFUSED") ||
      error.message.includes("ERR_CONNECTION_RESET")
    )) {
      console.error("❌ Error de red al conectar con el backend");
      console.error("💡 Verifica que:");
      console.error("   1. El backend esté corriendo en http://localhost:3001");
      console.error("   2. No haya un firewall bloqueando la conexión");
      console.error("   3. El puerto 3001 no esté siendo usado por otra aplicación");
    } else {
      console.error("❌ Backend no disponible:", error);
    }
    return false;
  }
};

export const login = async (correo, password) => {
  try {
    console.log("🔐 Intentando login con:", { correo, password: "***" });
    console.log("🌐 URL del backend:", `${API_URL}/users/login`);
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);
    
    let response;
    try {
      response = await fetch(`${API_URL}/users/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ correo, password }),
        signal: controller.signal,
        mode: 'cors'
      });
      clearTimeout(timeoutId);
    } catch (fetchError) {
      clearTimeout(timeoutId);
      if (fetchError.name === 'AbortError') {
        throw new Error("Timeout: El servidor no respondió en 10 segundos. Verifica que el backend esté corriendo.");
      }
      throw fetchError;
    }

    console.log("📡 Respuesta del servidor:", response.status, response.statusText);

    if (!response.ok) {
      let errorMessage = "Error en el login";
      let errorDetails = null;
      
      try {
        const errorData = await response.json();
        errorMessage = errorData.error || errorData.details || errorMessage;
        errorDetails = errorData;
        console.error("❌ Error del servidor:", errorData);
      } catch (e) {
        // Si no se puede parsear el JSON, usar el status
        if (response.status === 0 || response.status >= 500) {
          errorMessage = "No se pudo conectar con el servidor. Verifica que el backend esté corriendo.";
        } else if (response.status === 404) {
          errorMessage = "Endpoint no encontrado. Verifica la URL del backend.";
        } else {
          errorMessage = `Error ${response.status}: ${response.statusText}`;
        }
        console.error("❌ Error al parsear respuesta:", e);
      }
      
      const error = new Error(errorMessage);
      error.details = errorDetails;
      throw error;
    }

    const data = await response.json();
    console.log("✅ Login exitoso:", data);
    return data;
  } catch (error) {
    console.error("❌ Error en login service:", error);
    
    // Si es un error de red, dar un mensaje más claro
    if (error.message.includes("Failed to fetch") || error.message.includes("NetworkError")) {
      throw new Error("No se pudo conectar con el servidor. Verifica que el backend esté corriendo en http://localhost:3001");
    }
    
    throw error;
  }
};

export const obtenerUsuarios = async () => {
  try {
    const response = await fetch(`${API_URL}/users`);
    if (!response.ok) {
      throw new Error("Error al obtener usuarios");
    }
    return await response.json();
  } catch (error) {
    console.error("Error en obtenerUsuarios:", error);
    throw error;
  }
};


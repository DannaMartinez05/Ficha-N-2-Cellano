// Utilidad para verificar el estado del backend
export const checkBackendStatus = async () => {
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";
  
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);
    
    const response = await fetch(`${API_URL}/`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      },
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    
    if (response.ok) {
      const data = await response.json();
      return {
        connected: true,
        message: "Backend conectado correctamente",
        data
      };
    } else {
      return {
        connected: false,
        message: `Backend respondió con error: ${response.status}`,
        error: `Status ${response.status}`
      };
    }
  } catch (error) {
    if (error.name === 'AbortError') {
      return {
        connected: false,
        message: "Timeout: El backend no respondió en 3 segundos",
        error: "TIMEOUT",
        suggestion: "Verifica que el backend esté corriendo en http://localhost:3001"
      };
    } else if (error.message && error.message.includes("Failed to fetch")) {
      return {
        connected: false,
        message: "No se pudo conectar con el backend",
        error: "NETWORK_ERROR",
        suggestion: "Verifica que:\n1. El backend esté corriendo (npm run dev en la carpeta backend)\n2. El puerto 3001 no esté bloqueado\n3. No haya un firewall bloqueando la conexión"
      };
    } else {
      return {
        connected: false,
        message: `Error desconocido: ${error.message}`,
        error: error.message
      };
    }
  }
};


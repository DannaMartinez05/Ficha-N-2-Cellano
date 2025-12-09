const API_URL = "http://localhost:3001";

export const obtenerAsistencias = async () => {
  try {
    const response = await fetch(`${API_URL}/admin/asistencias`);
    if (!response.ok) {
      throw new Error("Error al obtener asistencias");
    }
    return await response.json();
  } catch (error) {
    console.error("Error en obtenerAsistencias:", error);
    throw error;
  }
};

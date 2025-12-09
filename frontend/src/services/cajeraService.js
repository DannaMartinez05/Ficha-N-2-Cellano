const API_URL = "http://localhost:3001";

export const verificarHuella = async (codigo) => {
  try {
    const response = await fetch(`${API_URL}/cajera/verificar`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ codigo })
    });

    if (!response.ok) {
      throw new Error("Error al verificar huella");
    }

    return await response.json();
  } catch (error) {
    console.error("Error en verificarHuella:", error);
    throw error;
  }
};

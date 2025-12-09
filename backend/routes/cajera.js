const express = require("express");
const router = express.Router();

// Importa la conexión a Supabase
const supabase = require("../db");

// -------------------------
// Verificar huella
// -------------------------
router.post("/verificar", async (req, res) => {
  try {
    const { codigo } = req.body;

    if (!codigo) {
      return res.status(400).json({ error: "Código es requerido" });
    }

    // Buscar usuario por código
    const { data: usuario, error: usuarioError } = await supabase
      .from("Usuarios")
      .select("*")
      .eq("codigo", codigo)
      .single();

    if (usuarioError || !usuario) {
      return res.status(404).json({ 
        mensaje: "Usuario no encontrado",
        error: "El código proporcionado no existe"
      });
    }

    // Registrar la asistencia
    const { data: asistencia, error: asistenciaError } = await supabase
      .from("Asistencias")
      .insert({
        usuario_id: usuario.id,
        fecha: new Date().toISOString(),
        estado: "presente"
      })
      .select()
      .single();

    if (asistenciaError) {
      return res.status(500).json({ 
        mensaje: "Error al registrar asistencia",
        error: asistenciaError.message
      });
    }

    res.json({
      mensaje: "Huella verificada correctamente",
      usuario: usuario,
      asistencia: asistencia
    });
  } catch (error) {
    res.status(500).json({ error: "Error en el servidor", details: error.message });
  }
});

module.exports = router;


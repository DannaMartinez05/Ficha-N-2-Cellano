const express = require("express");
const router = express.Router();

// Importa la conexión a Supabase
const supabase = require("../db");

// -------------------------
// Obtener todas las asistencias
// -------------------------
router.get("/asistencias", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("Asistencias")
      .select("*")
      .order("fecha", { ascending: false });

    if (error) {
      return res.status(500).json({ error: "Error al obtener asistencias", details: error.message });
    }

    res.json(data || []);
  } catch (error) {
    res.status(500).json({ error: "Error en el servidor", details: error.message });
  }
});

module.exports = router;


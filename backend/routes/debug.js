// Ruta de debug para verificar usuarios en la base de datos
const express = require("express");
const router = express.Router();
const supabase = require("../db");

// Obtener todos los usuarios (para debug)
router.get("/usuarios", async (req, res) => {
  try {
    console.log("🔍 Obteniendo todos los usuarios...");
    
    // Intentar con "Usuarios"
    let result = await supabase.from("Usuarios").select("*");
    
    if (result.error && result.error.message && result.error.message.includes("does not exist")) {
      console.log("⚠️ Intentando con 'usuarios' (minúscula)");
      result = await supabase.from("usuarios").select("*");
    }
    
    if (result.error) {
      return res.status(500).json({
        error: "Error al obtener usuarios",
        details: result.error.message
      });
    }
    
    console.log(`✅ Encontrados ${result.data?.length || 0} usuarios`);
    
    res.json({
      total: result.data?.length || 0,
      usuarios: result.data || [],
      estructura: result.data && result.data.length > 0 ? Object.keys(result.data[0]) : []
    });
  } catch (error) {
    res.status(500).json({
      error: "Error en el servidor",
      details: error.message
    });
  }
});

// Probar login específico
router.post("/test-login", async (req, res) => {
  try {
    const { correo, password } = req.body;
    
    if (!correo || !password) {
      return res.status(400).json({ error: "Correo y contraseña requeridos" });
    }
    
    console.log("🧪 Test login:", { correo, password: "***" });
    
    // Intentar con "Usuarios"
    let result = await supabase
      .from("Usuarios")
      .select("*")
      .eq("correo", correo)
      .eq("password", password);
    
    if (result.error && result.error.message && result.error.message.includes("does not exist")) {
      result = await supabase
        .from("usuarios")
        .select("*")
        .eq("correo", correo)
        .eq("password", password);
    }
    
    res.json({
      encontrado: !result.error && result.data && result.data.length > 0,
      cantidad: result.data?.length || 0,
      datos: result.data || [],
      error: result.error?.message || null
    });
  } catch (error) {
    res.status(500).json({
      error: "Error en el servidor",
      details: error.message
    });
  }
});

module.exports = router;


const express = require("express");
const router = express.Router();

// Importa la conexión a Supabase
const supabase = require("../db");

// -------------------------
// Obtener todos los usuarios
// -------------------------
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("Usuarios")
      .select("*");

    if (error) {
      return res.status(500).json({ error: "Error al obtener usuarios", details: error.message });
    }

    res.json(data || []);
  } catch (error) {
    res.status(500).json({ error: "Error en el servidor", details: error.message });
  }
});

// -------------------------
// Login
// -------------------------
router.post("/login", async (req, res) => {
  try {
    const { correo, password } = req.body;

    console.log("🔐 Intento de login:", { correo, password: "***" });

    if (!correo || !password) {
      return res.status(400).json({ error: "Correo y contraseña son requeridos" });
    }

    // Intentar con diferentes nombres de tabla (case-sensitive)
    let data = null;
    let error = null;
    let tablaUsada = "Usuarios";

    // Intentar primero con "Usuarios" (mayúscula)
    let result = await supabase
      .from("Usuarios")
      .select("*")
      .eq("correo", correo)
      .eq("password", password);
    
    data = result.data;
    error = result.error;

    // Si falla, intentar con "usuarios" (minúscula)
    if (error && error.message && error.message.includes("does not exist")) {
      console.log("⚠️ Intentando con tabla 'usuarios' (minúscula)");
      tablaUsada = "usuarios";
      result = await supabase
        .from("usuarios")
        .select("*")
        .eq("correo", correo)
        .eq("password", password);
      
      data = result.data;
      error = result.error;
    }

    console.log("📊 Resultado de consulta:", { 
      tabla: tablaUsada,
      encontrado: !!data, 
      cantidad: data?.length || 0,
      error: error?.message,
      datos: data ? JSON.stringify(data).substring(0, 200) : "null"
    });

    if (error) {
      console.error("❌ Error en Supabase:", error);
      return res.status(500).json({ 
        error: "Error al consultar la base de datos", 
        details: error.message,
        hint: "Verifica que la tabla 'Usuarios' exista en Supabase"
      });
    }

    if (!data || data.length === 0) {
      console.log("❌ No se encontró usuario con esas credenciales");
      return res.status(400).json({ 
        error: "Credenciales incorrectas",
        hint: "Verifica que el correo y contraseña sean correctos"
      });
    }

    // Si data es un array, tomar el primer elemento
    const userData = Array.isArray(data) ? data[0] : data;

    console.log("👤 Usuario encontrado:", { 
      id: userData.id,
      correo: userData.correo, 
      user: userData.user,
      nombre: userData.nombre,
      campos_disponibles: Object.keys(userData)
    });

    // Determinar el rol basado SOLO en el campo 'user'
    // Si el campo 'user' contiene 'admin' → admin
    // Si el campo 'user' contiene 'cajera' o 'cajero' → cajera
    // Si no, usar el valor exacto del campo 'user' como rol
    let rol = "usuario";
    
    if (userData.user) {
      const userValue = String(userData.user).toLowerCase().trim();
      console.log("🔍 Analizando campo 'user':", userValue);
      
      if (userValue === "admin" || userValue.includes("admin")) {
        rol = "admin";
      } else if (userValue === "cajera" || userValue === "cajero" || userValue.includes("cajera") || userValue.includes("cajero")) {
        rol = "cajera";
      } else {
        // Si no coincide, usar el valor del campo user como rol
        rol = userValue;
        console.log("⚠️ Rol no reconocido, usando valor del campo 'user':", rol);
      }
    } else {
      console.warn("⚠️ El usuario no tiene campo 'user', usando rol por defecto");
    }

    console.log("✅ Rol determinado:", rol);

    // Agregar el rol al objeto de usuario
    const userWithRol = {
      ...userData,
      rol: rol
    };

    res.json({ message: "Login correcto", user: userWithRol });
  } catch (error) {
    console.error("❌ Error en login:", error);
    res.status(500).json({ 
      error: "Error en el servidor", 
      details: error.message,
      stack: process.env.NODE_ENV === "development" ? error.stack : undefined
    });
  }
});

// -------------------------
// Crear nuevo usuario
// -------------------------
router.post("/", async (req, res) => {
  try {
    const { correo, password, rol, nombre, user } = req.body;

    if (!correo || !password) {
      return res.status(400).json({ 
        error: "Correo y contraseña son requeridos" 
      });
    }

    // Usar 'user' si viene, si no usar 'rol', si no usar 'correo' como default
    const userValue = user || rol || correo.split("@")[0];

    // Verificar si el usuario ya existe (intentar con ambos nombres de tabla)
    let existingUser = null;
    let checkResult = await supabase
      .from("Usuarios")
      .select("*")
      .eq("correo", correo)
      .single();
    
    existingUser = checkResult.data;
    
    if (checkResult.error && checkResult.error.message && checkResult.error.message.includes("does not exist")) {
      checkResult = await supabase
        .from("usuarios")
        .select("*")
        .eq("correo", correo)
        .single();
      existingUser = checkResult.data;
    }

    if (existingUser) {
      return res.status(400).json({ error: "El correo ya está registrado" });
    }

    // Crear nuevo usuario
    // La tabla tiene: id, correo, password, user, nombre
    let data = null;
    let error = null;
    
    // Intentar con "Usuarios" primero
    let insertResult = await supabase
      .from("Usuarios")
      .insert({
        correo,
        password,
        user: userValue, // Campo 'user' contiene el rol/nombre de usuario
        nombre: nombre || correo
      })
      .select()
      .single();
    
    data = insertResult.data;
    error = insertResult.error;
    
    // Si falla, intentar con "usuarios" (minúscula)
    if (error && error.message && error.message.includes("does not exist")) {
      insertResult = await supabase
        .from("usuarios")
        .insert({
          correo,
          password,
          user: userValue,
          nombre: nombre || correo
        })
        .select()
        .single();
      
      data = insertResult.data;
      error = insertResult.error;
    }

    if (error) {
      return res.status(500).json({ 
        error: "Error al crear usuario", 
        details: error.message 
      });
    }

    res.status(201).json({ 
      message: "Usuario creado exitosamente", 
      user: data 
    });
  } catch (error) {
    res.status(500).json({ error: "Error en el servidor", details: error.message });
  }
});

module.exports = router;
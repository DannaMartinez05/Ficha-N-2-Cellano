require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();

// Middlewares
// Configurar CORS para permitir todas las conexiones del frontend
app.use(cors({
  origin: true, // Permitir todos los orígenes en desarrollo
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"]
}));
app.use(express.json());

// Log de todas las peticiones para debug
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path} - ${new Date().toISOString()}`);
  next();
});

// Ruta de health check simple
app.get("/", (req, res) => {
  res.json({ 
    message: "Backend funcionando correctamente",
    status: "ok",
    timestamp: new Date().toISOString()
  });
});

// Ruta de prueba de conexión
app.get("/test", async (req, res) => {
  try {
    console.log("🔍 Probando conexión con Supabase...");
    const supabase = require("./db");
    
    // Intentar con diferentes nombres de tabla
    let result = await supabase.from("Usuarios").select("*").limit(1);
    
    if (result.error) {
      // Intentar con minúscula
      console.log("⚠️ Intentando con tabla 'usuarios' (minúscula)...");
      result = await supabase.from("usuarios").select("*").limit(1);
    }
    
    if (result.error) {
      console.error("❌ Error:", result.error);
      return res.status(500).json({ 
        error: "Error conectando a Supabase", 
        details: result.error.message,
        hint: "Verifica que la tabla 'Usuarios' o 'usuarios' exista en Supabase"
      });
    }
    
    console.log("✅ Conexión exitosa!");
    res.json({ 
      message: "Conexión exitosa con Supabase",
      tabla: "Usuarios encontrada",
      usuarios_encontrados: result.data?.length || 0
    });
  } catch (error) {
    console.error("❌ Error en test:", error);
    res.status(500).json({ 
      error: "Error en el servidor", 
      details: error.message 
    });
  }
});

// Rutas
app.use("/users", require("./routes/users"));
app.use("/admin", require("./routes/admin"));
app.use("/cajera", require("./routes/cajera"));
app.use("/init", require("./routes/init"));
app.use("/debug", require("./routes/debug"));

// Inicializar servidor
app.listen(3001, () => {
  console.log("Servidor backend corriendo en http://localhost:3001");
  console.log("Endpoint de prueba: http://localhost:3001/test");
});
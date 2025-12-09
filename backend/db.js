require("dotenv").config();
const { createClient } = require("@supabase/supabase-js");

// Configuración de Supabase
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("❌ Error: Faltan las variables de entorno de Supabase");
  console.error("📝 Verifica que el archivo .env exista en la carpeta backend");
  console.error("📝 El archivo debe contener:");
  console.error("   SUPABASE_URL=tu_url_aqui");
  console.error("   SUPABASE_ANON_KEY=tu_key_aqui");
  process.exit(1);
}

// Crear cliente de Supabase
const supabase = createClient(supabaseUrl, supabaseAnonKey);

console.log("✅ Base de datos Supabase conectada");
console.log("🔗 URL:", supabaseUrl.substring(0, 30) + "...");

module.exports = supabase;
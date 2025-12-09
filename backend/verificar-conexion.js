// Script para verificar la conexión con Supabase
require("dotenv").config();
const { createClient } = require("@supabase/supabase-js");

console.log("🔍 Verificando conexión con Supabase...\n");

// Verificar variables de entorno
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("❌ Error: Faltan las variables de entorno");
  console.error("\n📝 Crea un archivo .env en la carpeta backend con:");
  console.error("SUPABASE_URL=https://ztsykzbdlqyejzqydvcz.supabase.co");
  console.error("SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...");
  process.exit(1);
}

console.log("✅ Variables de entorno encontradas");
console.log("🔗 URL:", supabaseUrl);
console.log("🔑 Key:", supabaseAnonKey.substring(0, 20) + "...\n");

// Crear cliente
const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Probar conexión
(async () => {
  try {
    console.log("🔍 Probando conexión...");
    
    // Intentar con "Usuarios" (mayúscula)
    let result = await supabase.from("Usuarios").select("*").limit(1);
    
    if (result.error) {
      console.log("⚠️ Error con 'Usuarios', intentando con 'usuarios'...");
      result = await supabase.from("usuarios").select("*").limit(1);
    }
    
    if (result.error) {
      console.error("❌ Error:", result.error.message);
      console.error("\n💡 Posibles soluciones:");
      console.error("1. Verifica que la tabla exista en Supabase");
      console.error("2. Verifica que el nombre de la tabla sea correcto");
      console.error("3. Verifica los permisos de la tabla en Supabase");
      process.exit(1);
    }
    
    console.log("✅ Conexión exitosa!");
    console.log("📊 Usuarios encontrados:", result.data?.length || 0);
    
    if (result.data && result.data.length > 0) {
      console.log("\n👤 Primer usuario:");
      console.log(JSON.stringify(result.data[0], null, 2));
    }
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
})();


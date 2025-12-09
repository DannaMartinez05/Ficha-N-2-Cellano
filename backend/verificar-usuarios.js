require("dotenv").config();
const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("❌ Error: Faltan las variables de entorno");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

(async () => {
  console.log("\n🔍 Consultando usuarios en Supabase...\n");
  
  let result = await supabase.from("Usuarios").select("correo, password, user, nombre");
  
  if (result.error && result.error.message && result.error.message.includes("does not exist")) {
    console.log("⚠️ Intentando con tabla 'usuarios' (minúscula)...");
    result = await supabase.from("usuarios").select("correo, password, user, nombre");
  }
  
  if (result.error) {
    console.error("❌ Error:", result.error.message);
    process.exit(1);
  }
  
  if (!result.data || result.data.length === 0) {
    console.log("⚠️ No se encontraron usuarios en la base de datos");
    console.log("\n📝 Para crear usuarios, ejecuta:");
    console.log("   npm run crear-usuarios");
  } else {
    console.log("=".repeat(50));
    console.log("📋 USUARIOS DISPONIBLES PARA LOGIN");
    console.log("=".repeat(50));
    console.log();
    
    result.data.forEach((u, index) => {
      console.log(`${index + 1}. Correo: ${u.correo}`);
      console.log(`   Contraseña: ${u.password}`);
      console.log(`   User: ${u.user || "N/A"}`);
      console.log(`   Nombre: ${u.nombre || "N/A"}`);
      console.log();
    });
    
    console.log("=".repeat(50));
    console.log("\n💡 Puedes usar cualquiera de estos correos y contraseñas para hacer login");
  }
})();


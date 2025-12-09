// Script para crear usuarios iniciales (admin y cajera) en Supabase
require("dotenv").config();
const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("❌ Error: Faltan las variables de entorno");
  console.error("📝 Crea el archivo .env en la carpeta backend");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

const usuarios = [
  {
    correo: "admin@admin.com",
    password: "123",
    user: "admin"
  },
  {
    correo: "cajera@caja.com",
    password: "123",
    user: "cajera"
  }
];

async function crearUsuarios() {
  console.log("🚀 Creando usuarios iniciales...\n");

  for (const usuario of usuarios) {
    try {
      // Intentar con tabla "Usuarios" primero
      let tabla = "Usuarios";
      let { data: existente, error: errorSelect } = await supabase
        .from(tabla)
        .select("*")
        .eq("correo", usuario.correo)
        .maybeSingle();

      // Si no existe la tabla o hay error, intentar con "usuarios"
      if (errorSelect && errorSelect.message && errorSelect.message.includes("does not exist")) {
        tabla = "usuarios";
        const result = await supabase
          .from(tabla)
          .select("*")
          .eq("correo", usuario.correo)
          .maybeSingle();
        existente = result.data;
        errorSelect = result.error;
      }

      if (existente) {
        console.log(`⚠️  Usuario ${usuario.correo} ya existe, actualizando...`);
        
        // Actualizar usuario existente
        const { data, error } = await supabase
          .from(tabla)
          .update({
            password: usuario.password,
            user: usuario.user
          })
          .eq("correo", usuario.correo)
          .select()
          .single();

        if (error) {
          console.error(`❌ Error actualizando ${usuario.correo}:`, error.message);
        } else {
          console.log(`✅ Usuario ${usuario.correo} actualizado correctamente`);
        }
      } else {
        // Crear nuevo usuario
        let { data, error } = await supabase
          .from(tabla)
          .insert(usuario)
          .select()
          .single();

        // Si falla, intentar con la otra tabla
        if (error && error.message && error.message.includes("does not exist")) {
          tabla = tabla === "Usuarios" ? "usuarios" : "Usuarios";
          const result = await supabase
            .from(tabla)
            .insert(usuario)
            .select()
            .single();
          data = result.data;
          error = result.error;
        }

        if (error) {
          console.error(`❌ Error creando ${usuario.correo}:`, error.message);
        } else {
          console.log(`✅ Usuario ${usuario.correo} creado correctamente`);
        }
      }
    } catch (error) {
      console.error(`❌ Error procesando ${usuario.correo}:`, error.message);
    }
  }

  console.log("\n📊 Verificando usuarios creados...");
  const { data: todosUsuarios, error } = await supabase
    .from("Usuarios")
    .select("*");

  if (error) {
    console.error("❌ Error obteniendo usuarios:", error.message);
  } else {
    console.log(`\n✅ Total de usuarios: ${todosUsuarios?.length || 0}`);
    todosUsuarios?.forEach(u => {
      console.log(`   - ${u.correo} (${u.user})`);
    });
  }

  console.log("\n✨ Proceso completado!");
  console.log("\n📝 Credenciales de acceso:");
  console.log("   Admin:  admin@admin.com / 123");
  console.log("   Cajera: cajera@caja.com / 123");
}

crearUsuarios()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error fatal:", error);
    process.exit(1);
  });


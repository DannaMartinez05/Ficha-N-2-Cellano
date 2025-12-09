// Ruta para inicializar usuarios por defecto
const express = require("express");
const router = express.Router();
const supabase = require("../db");

router.post("/usuarios", async (req, res) => {
  try {
    console.log("🚀 Inicializando usuarios por defecto...");

    const usuarios = [
      {
        correo: "admin@admin.com",
        password: "123",
        user: "admin",
        nombre: "Administrador"
      },
      {
        correo: "cajera@caja.com",
        password: "123",
        user: "cajera",
        nombre: "Cajera"
      }
    ];

    const resultados = [];

    for (const usuario of usuarios) {
      try {
        // Verificar si existe
        let result = await supabase
          .from("Usuarios")
          .select("*")
          .eq("correo", usuario.correo)
          .single();

        if (result.error && result.error.message.includes("does not exist")) {
          result = await supabase
            .from("usuarios")
            .select("*")
            .eq("correo", usuario.correo)
            .single();
        }

        if (result.data) {
          // Actualizar
          let updateResult = await supabase
            .from("Usuarios")
            .update({
              password: usuario.password,
              user: usuario.user,
              nombre: usuario.nombre
            })
            .eq("correo", usuario.correo)
            .select()
            .single();

          if (updateResult.error && updateResult.error.message.includes("does not exist")) {
            updateResult = await supabase
              .from("usuarios")
              .update({
                password: usuario.password,
                user: usuario.user,
                nombre: usuario.nombre
              })
              .eq("correo", usuario.correo)
              .select()
              .single();
          }

          resultados.push({
            correo: usuario.correo,
            accion: "actualizado",
            exito: !updateResult.error,
            error: updateResult.error?.message
          });
        } else {
          // Crear
          let insertResult = await supabase
            .from("Usuarios")
            .insert(usuario)
            .select()
            .single();

          if (insertResult.error && insertResult.error.message.includes("does not exist")) {
            insertResult = await supabase
              .from("usuarios")
              .insert(usuario)
              .select()
              .single();
          }

          resultados.push({
            correo: usuario.correo,
            accion: "creado",
            exito: !insertResult.error,
            error: insertResult.error?.message
          });
        }
      } catch (error) {
        resultados.push({
          correo: usuario.correo,
          accion: "error",
          exito: false,
          error: error.message
        });
      }
    }

    res.json({
      message: "Proceso de inicialización completado",
      resultados: resultados
    });
  } catch (error) {
    res.status(500).json({
      error: "Error al inicializar usuarios",
      details: error.message
    });
  }
});

module.exports = router;


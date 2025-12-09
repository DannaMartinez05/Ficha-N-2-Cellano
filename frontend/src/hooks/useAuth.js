import { useState, useEffect } from "react";
import { login as loginService } from "../services/authService";

export const useAuth = () => {
  const [usuario, setUsuario] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Cargar usuario desde localStorage al iniciar
  useEffect(() => {
    const usuarioGuardado = localStorage.getItem("usuario");
    if (usuarioGuardado) {
      setUsuario(JSON.parse(usuarioGuardado));
    }
  }, []);

  const login = async (correo, password) => {
    setLoading(true);
    setError(null);
    
    try {
      console.log("Iniciando login...");
      const response = await loginService(correo, password);
      
      if (!response || !response.user) {
        throw new Error("No se recibieron datos del usuario");
      }
      
      const userData = response.user;
      console.log("Datos del usuario recibidos:", userData);
      
      // Guardar usuario en estado y localStorage
      setUsuario(userData);
      localStorage.setItem("usuario", JSON.stringify(userData));
      
      // Determinar el rol basado en los datos del usuario
      // El backend ya determina el rol basado en el campo 'user'
      // Si viene 'rol' del backend, usarlo; si no, inferirlo del campo 'user'
      let rol = userData.rol;
      
      if (!rol && userData.user) {
        const userLower = userData.user.toLowerCase();
        if (userLower.includes("admin")) {
          rol = "admin";
        } else if (userLower.includes("cajera") || userLower.includes("cajero")) {
          rol = "cajera";
        } else {
          rol = "usuario";
        }
      }
      
      if (!rol) {
        rol = "usuario";
      }
      
      console.log("Rol determinado:", rol);
      setLoading(false);
      return rol;
    } catch (err) {
      console.error("Error en login hook:", err);
      const errorMessage = err.message || "Error al iniciar sesión. Verifica tu conexión y credenciales.";
      setError(errorMessage);
      setLoading(false);
      return null;
    }
  };

  const logout = () => {
    setUsuario(null);
    localStorage.removeItem("usuario");
    setError(null);
  };

  return {
    usuario,
    login,
    logout,
    loading,
    error
  };
};

import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { verificarBackend } from "../services/authService";
import "./Login.css";
import logoCellano from "../assets/logo.jpg";


const Login = () => {
  const [tipoUsuario, setTipoUsuario] = useState("admin"); // "admin" o "cajera"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [backendConectado, setBackendConectado] = useState(false);
  const [verificando, setVerificando] = useState(true);

  const { login, loading, error } = useAuth();
  const navigate = useNavigate();

  // Actualizar email y password cuando cambia el tipo de usuario
  useEffect(() => {
    if (tipoUsuario === "admin") {
      setEmail("admin@admin.com");
      setPassword("123");
    } else if (tipoUsuario === "cajera") {
      setEmail("cajera@caja.com");
      setPassword("123");
    }
  }, [tipoUsuario]);

  // Verificar conexión con backend al cargar
  useEffect(() => {
    const verificar = async () => {
      setVerificando(true);
      console.log("🔍 Verificando backend...");
      const conectado = await verificarBackend();
      setBackendConectado(conectado);
      setVerificando(false);
      
      if (!conectado) {
        console.warn("⚠️ Backend no disponible en el primer intento. Reintentando...");
        // Intentar de nuevo después de 2 segundos
        setTimeout(async () => {
          console.log("🔄 Reintentando conexión con backend...");
          const reconectado = await verificarBackend();
          setBackendConectado(reconectado);
          if (!reconectado) {
            console.error("❌ Backend no disponible después de reintentos");
            console.error("💡 Asegúrate de que el backend esté corriendo:");
            console.error("   cd backend");
            console.error("   npm run dev");
          }
        }, 2000);
      } else {
        console.log("✅ Backend conectado correctamente");
      }
    };
    
    // Verificar inmediatamente
    verificar();
    
    // Verificar cada 5 segundos por si el backend se inicia después
    const interval = setInterval(verificar, 5000);
    
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const rol = await login(email, password);

      console.log("Rol recibido del login:", rol);

      if (rol === "admin") {
        navigate("/admin");
      } else if (rol === "cajera") {
        navigate("/cajera");
      } else {
        // Si no hay rol o es "usuario", mostrar mensaje
        console.warn("Rol no reconocido o no definido:", rol);
        // El error ya está manejado en useAuth
      }
    } catch (err) {
      console.error("Error en handleSubmit:", err);
      // El error ya está manejado en useAuth
    }
  };

  return (
    <div className="login-screen">
      <div className="login-card">
        <div className="login-logo"><img 
    src={logoCellano} 
    alt="Logo CELLANO"
    style={{ width: "120px", marginBottom: "10px" }}
  /></div>
        <h1 className="login-title">Sistema Escolar</h1>
        <p className="login-subtitle">Control Administrativo</p>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label htmlFor="tipoUsuario">Tipo de Usuario</label>
            <select
              id="tipoUsuario"
              value={tipoUsuario}
              onChange={(e) => setTipoUsuario(e.target.value)}
              className="tipo-usuario-select"
            >
              <option value="admin">Administrador</option>
              <option value="cajera">Cajera</option>
            </select>
          </div>
          <div className="input-group">
            <label htmlFor="email">Correo Electrónico</label>
            <input
              type="email"
              id="email"
              placeholder="Ingrese su correo"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="username"
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              placeholder="Ingrese su contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
            />
          </div>
                <button type="submit" className="login-button" disabled={loading || verificando}>
                  {loading ? "Ingresando..." : verificando ? "Verificando..." : "Iniciar Sesión"}
                </button>
                {verificando && (
                  <p className="info-message" style={{ marginTop: "10px", fontSize: "14px" }}>
                    🔍 Verificando conexión con el backend...
                  </p>
                )}
                {!verificando && !backendConectado && (
                  <div className="error-message" style={{ marginTop: "10px", fontSize: "14px", textAlign: "left", padding: "12px", background: "#fee2e2", borderRadius: "8px" }}>
                    <strong>⚠️ Backend no disponible</strong>
                    <p style={{ margin: "8px 0 0 0", fontSize: "13px" }}>
                      El backend no está corriendo en http://localhost:3001
                    </p>
                    <p style={{ margin: "8px 0 0 0", fontSize: "12px", color: "#6b7280" }}>
                      <strong>Para solucionarlo:</strong><br/>
                      1. Abre una terminal PowerShell<br/>
                      2. Navega a: <code>cd "C:\Users\jimen\Desktop\Reto de la gobernacion\backend"</code><br/>
                      3. Ejecuta: <code>npm run dev</code>
                    </p>
                  </div>
                )}
                {error && <p className="error-message">{error}</p>}
        </form>
      </div>
    </div>
  );
};

export default Login;

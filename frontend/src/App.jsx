import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import AdminPage from "./pages/AdminPage";
import AdminAsistenciasPage from "./pages/AdminAsistenciasPage";
import AdminConsultasPage from "./pages/AdminConsultasPage";
import AdminEstadisticasPage from "./pages/AdminEstadisticasPage";
import AdminPagosPage from "./pages/AdminPagosPage";
import AdminCargaCVGPage from "./pages/AdminCargaCVGPage";
import AdminExportarPage from "./pages/AdminExportarPage";
import AdminAdministracionPage from "./pages/AdminAdministracionPage";
import AdminConfiguracionPage from "./pages/AdminConfiguracionPage";
import CajeraPage from "./pages/CajeraPage";
import VerificacionHuellaPage from "./pages/VerificacionHuellaPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/admin/asistencias" element={<AdminAsistenciasPage />} />
        <Route path="/admin/consultas" element={<AdminConsultasPage />} />
        <Route path="/admin/estadisticas" element={<AdminEstadisticasPage />} />
        <Route path="/admin/pagos" element={<AdminPagosPage />} />
        <Route path="/admin/carga-cvg" element={<AdminCargaCVGPage />} />
        <Route path="/admin/exportar" element={<AdminExportarPage />} />
        <Route path="/admin/administracion" element={<AdminAdministracionPage />} />
        <Route path="/admin/configuracion" element={<AdminConfiguracionPage />} />
        <Route path="/cajera" element={<CajeraPage />} />
        <Route path="/cajera/verificar" element={<VerificacionHuellaPage />} />
      </Routes>
    </Router>
  );
}

export default App;

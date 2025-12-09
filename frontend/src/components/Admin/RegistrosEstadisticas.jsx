import "./RegistrosEstadisticas.css";

const RegistrosEstadisticas = () => {
  const estadisticasSemanales = [];
  const estadisticasMensuales = [];

  const getEstadoBadge = (estado) => {
    if (estado === "Critico") {
      return "badge-critico";
    } else if (estado === "Alerta") {
      return "badge-alerta";
    }
    return "badge-normal";
  };

  const getPorcentajeBadge = (porcentaje) => {
    if (porcentaje >= 94) {
      return "badge-success";
    } else if (porcentaje >= 90) {
      return "badge-alerta";
    }
    return "badge-critico";
  };

  return (
    <div className="registros-estadisticas">
      <h1 className="page-title">Registros y Estadísticas</h1>

      <div className="estadisticas-section">
        <h2 className="section-title">Estadísticas Semanales</h2>
        <div className="table-container">
          <table className="estadisticas-table">
            <thead>
              <tr>
                <th>ESTUDIANTE</th>
                <th>CÓDIGO</th>
                <th>SALÓN</th>
                <th>FALLAS SEMANA</th>
                <th>ESTADO</th>
              </tr>
            </thead>
            <tbody>
              {estadisticasSemanales.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: "center", padding: "40px", color: "#6b7280" }}>
                    No hay datos disponibles
                  </td>
                </tr>
              ) : (
                estadisticasSemanales.map((item, index) => (
                  <tr key={index}>
                    <td>{item.estudiante}</td>
                    <td>{item.codigo}</td>
                    <td>{item.salon}</td>
                    <td>{item.fallasSemana}</td>
                    <td>
                      <span className={`badge ${getEstadoBadge(item.estado)}`}>
                        {item.estado}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="estadisticas-section">
        <h2 className="section-title">Estadísticas Mensuales</h2>
        <div className="table-container">
          <table className="estadisticas-table">
            <thead>
              <tr>
                <th>MES</th>
                <th>ASISTENCIAS</th>
                <th>FALLAS</th>
                <th>ALMUERZOS</th>
                <th>LONCHERAS</th>
                <th>% ASISTENCIA</th>
              </tr>
            </thead>
            <tbody>
              {estadisticasMensuales.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center", padding: "40px", color: "#6b7280" }}>
                    No hay datos disponibles
                  </td>
                </tr>
              ) : (
                estadisticasMensuales.map((item, index) => (
                  <tr key={index}>
                    <td>{item.mes}</td>
                    <td>{item.asistencias.toLocaleString()}</td>
                    <td>{item.fallas.toLocaleString()}</td>
                    <td>{item.almuerzos.toLocaleString()}</td>
                    <td>{item.loncheras.toLocaleString()}</td>
                    <td>
                      <span className={`badge ${getPorcentajeBadge(item.porcentaje)}`}>
                        {item.porcentaje}%
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default RegistrosEstadisticas;


import { useState } from "react";
import "./AsistenciasDia.css";

const AsistenciasDia = () => {
  const [fecha, setFecha] = useState("06/12/2025");
  const [salon, setSalon] = useState("Todos los salones");
  const [nombre, setNombre] = useState("");
  const [codigo, setCodigo] = useState("");

  const asistencias = [];

  return (
    <div className="asistencias-dia">
      <h1 className="page-title">Asistencias del Día</h1>

      <div className="filters-card">
        <div className="filter-row">
          <div className="filter-group">
            <label>Fecha</label>
            <input
              type="text"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
              placeholder="Fecha"
            />
            <span className="filter-icon">📅</span>
          </div>
          <div className="filter-group">
            <label>Salón</label>
            <select value={salon} onChange={(e) => setSalon(e.target.value)}>
              <option>Todos los salones</option>
              <option>1A</option>
              <option>2A</option>
              <option>K4</option>
              <option>10</option>
            </select>
            <span className="filter-icon">▼</span>
          </div>
          <div className="filter-group">
            <label>Nombre</label>
            <input
              type="text"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Buscar estudiante..."
            />
          </div>
          <div className="filter-group">
            <label>Código</label>
            <input
              type="text"
              value={codigo}
              onChange={(e) => setCodigo(e.target.value)}
              placeholder="Código..."
            />
          </div>
          <button className="search-btn">
            <span>🔍</span> Buscar
          </button>
        </div>
      </div>

      <div className="content-row">
        <div className="table-container">
          <table className="asistencias-table">
            <thead>
              <tr>
                <th>CÓDIGO</th>
                <th>NOMBRE</th>
                <th>SALÓN</th>
                <th>ASISTENCIA</th>
                <th>ALMUERZO</th>
                <th>LONCHERA</th>
              </tr>
            </thead>
            <tbody>
              {asistencias.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center", padding: "40px", color: "#6b7280" }}>
                    No hay datos disponibles
                  </td>
                </tr>
              ) : (
                asistencias.map((item, index) => (
                  <tr key={index}>
                    <td>{item.codigo}</td>
                    <td>{item.nombre}</td>
                    <td>{item.salon}</td>
                    <td>
                      <span
                        className={`badge ${
                          item.asistencia === "Presente" ? "badge-success" : "badge-danger"
                        }`}
                      >
                        {item.asistencia}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          item.almuerzo === "Si" ? "badge-success" : "badge-danger"
                        }`}
                      >
                        {item.almuerzo}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          item.lonchera === "Si" ? "badge-success" : "badge-danger"
                        }`}
                      >
                        {item.lonchera}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="resumen-card">
          <h3>Resumen del Día</h3>
          <div className="resumen-item">
            <span className="resumen-label">Total Asistentes</span>
            <span className="resumen-value green">0</span>
          </div>
          <div className="resumen-item">
            <span className="resumen-label">Total Fallas</span>
            <span className="resumen-value red">0</span>
          </div>
          <div className="resumen-item">
            <span className="resumen-label">Total Almuerzos</span>
            <span className="resumen-value blue">0</span>
          </div>
          <div className="resumen-item">
            <span className="resumen-label">Total Loncheras</span>
            <span className="resumen-value orange">0</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AsistenciasDia;


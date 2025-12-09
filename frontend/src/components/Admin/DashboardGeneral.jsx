import "./DashboardGeneral.css";

const DashboardGeneral = () => {
  const metrics = [
    {
      title: "Loncheras Entregadas Hoy",
      value: "0",
      icon: "📦",
      color: "#f59e0b",
    },
    {
      title: "Estudiantes Activos",
      value: "0",
      icon: "👥",
      color: "#8b5cf6",
    },
    {
      title: "Estudiantes Inactivos",
      value: "0",
      icon: "👤",
      color: "#8b5cf6",
    },
    {
      title: "Más de 3 Fallas",
      value: "0",
      icon: "⚠️",
      color: "#f59e0b",
    },
    {
      title: "% Asistencia Mensual",
      value: "0%",
      icon: "📊",
      color: "#3b82f6",
    },
    {
      title: "Almuerzos del Mes",
      value: "0",
      icon: "🍽️",
      color: "#8b5cf6",
    },
    {
      title: "Loncheras del Mes",
      value: "0",
      icon: "📦",
      color: "#f59e0b",
    },
  ];

  return (
    <div className="dashboard-general">
      <h1 className="page-title">Dashboard General</h1>
      <div className="metrics-grid">
        {metrics.map((metric, index) => (
          <div key={index} className="metric-card">
            <div className="metric-icon" style={{ color: metric.color }}>
              {metric.icon}
            </div>
            <div className="metric-content">
              <h3 className="metric-title">{metric.title}</h3>
              <p className="metric-value">{metric.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DashboardGeneral;


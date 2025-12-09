import { useEffect, useState } from "react";
import { obtenerAsistencias } from "../../services/adminService";

const Asistencias = () => {
  const [asistencias, setAsistencias] = useState([]);

  useEffect(() => {
    const cargarAsistencias = async () => {
      const data = await obtenerAsistencias();
      setAsistencias(data);
    };

    cargarAsistencias();
  }, []);

  return (
    <div>
      <h2>Asistencias</h2>

      <ul>
        {asistencias.map((item, index) => (
          <li key={index}>
            {item.nombre} - {item.fecha}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Asistencias;

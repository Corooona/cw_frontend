import React, { useState, useEffect } from 'react';
import Layout from "../components/Layout";
import { Search, Star, Clock } from "lucide-react";

export default function MisCasos() {

  const [casos, setCasos] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("antiguos");

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://localhost/cw_posts/mis_colaboraciones.php", {
      headers: { "Authorization": "Bearer " + token }
    })
      .then(res => res.json())
      .then(data => {
        console.log("Casos cargados:", data);
        setCasos(data);
      })
      .catch(err => console.error("Error:", err));
  }, []);

  const casosFiltrados = casos.filter(c =>
    c.nombre?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout title="Mis casos">

      {/* Buscador */}
      <div style={{
        padding: '30px 40px 20px',
        display: 'flex',
        justifyContent: 'center'
      }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '500px' }}>
          <input
            type="text"
            placeholder="Busca dentro de tus casos"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 20px',
              borderRadius: '25px',
              border: '1px solid #ccc',
              fontSize: '16px',
              outline: 'none',
              backgroundColor: 'white'
            }}
          />
          <Search
            size={20}
            color="#999"
            style={{
              position: 'absolute',
              right: '20px',
              top: '50%',
              transform: 'translateY(-50%)'
            }}
          />
        </div>
      </div>

      {/* Filtros */}
      <div style={{
        padding: '0 40px 20px',
        display: 'flex',
        justifyContent: 'center',
        gap: '15px'
      }}>
        <button
          onClick={() => setActiveFilter('antiguos')}
          style={{
            backgroundColor: activeFilter === 'antiguos' ? '#3d5a80' : '#5b7ba6',
            color: 'white',
            padding: '10px 25px',
            borderRadius: '25px',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Star size={16} /> Más antiguos
        </button>

        <button
          onClick={() => setActiveFilter('recientes')}
          style={{
            backgroundColor: activeFilter === 'recientes' ? '#3d5a80' : '#5b7ba6',
            color: 'white',
            padding: '10px 25px',
            borderRadius: '25px',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Star size={16} /> Recientes
        </button>

        <button
          onClick={() => setActiveFilter('alfabeticamente')}
          style={{
            backgroundColor: activeFilter === 'alfabeticamente' ? '#3d5a80' : '#2e5077',
            color: 'white',
            padding: '10px 25px',
            borderRadius: '25px',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Clock size={16} /> Alfabéticamente
        </button>
      </div>

      {/* Tabla de casos */}
      <div style={{ padding: "20px 40px" }}>
        <table style={{
          width: "100%",
          borderCollapse: "collapse",
          backgroundColor: "white"
        }}>
          <thead>
            <tr style={{ backgroundColor: "#0a2351", color: "white" }}>
              <th style={{ padding: "15px 20px", width: "20%" }}>Nombre</th>
              <th style={{ padding: "15px 20px", width: "15%" }}>Fecha</th>
              <th style={{ padding: "15px 20px", width: "45%" }}>Descripción</th>
              <th style={{ padding: "15px 20px", width: "20%", textAlign: "center" }}>Acción</th>
            </tr>
          </thead>

          <tbody>
            {casosFiltrados.map((caso, i) => (
              <tr
                key={caso.id}
                style={{
                  backgroundColor: i % 2 === 0 ? "#e8f0f8" : "#f5f8fb"
                }}
              >
                <td style={{ padding: "20px" }}>{caso.nombre}</td>
                <td style={{ padding: "20px" }}>{caso.fecha}</td>
                <td style={{ padding: "20px" }}>{caso.descripcion}</td>
                <td style={{ padding: "20px", textAlign: "center" }}>
                  <button
                    style={{
                      backgroundColor: "#5b7ba6",
                      color: "white",
                      padding: "8px 20px",
                      borderRadius: "20px",
                      border: "none",
                      cursor: "pointer"
                    }}
                  >
                    Ir al caso
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </Layout>
  );
}

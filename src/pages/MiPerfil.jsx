import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { Upload } from 'lucide-react';

export default function MiPerfil() {
  const [descripcion, setDescripcion] = useState('');
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("http://localhost/cw_posts/main.php?me=1", {
      headers: { "Authorization": "Bearer " + token }
    })
      .then(res => res.json())
      .then(data => {
        setUsuario(data);
        setDescripcion(data.descripcion || "");
      })
      .catch(err => console.error("Error cargando usuario:", err));
  }, []);

  const handleGuardarDescripcion = () => {
    const token = localStorage.getItem("token");

    fetch("http://127.0.0.1:8001/descripcion/update", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify({ descripcion })
    })
      .then(res => res.json())
      .then(() => alert("Descripción guardada correctamente"))
      .catch(err => console.error(err));
  };

  if (!usuario) {
    return <h2 style={{ padding: 40 }}>Cargando perfil…</h2>;
  }

  return (
    <Layout title={`Bienvenido ${usuario.name}`}>

      {/* CONTENIDO DEL PERFIL */}
      <div style={{ padding: '40px', display: 'flex', gap: '60px' }}>

        {/* IZQUIERDA */}
        <div style={{ minWidth: "300px" }}>
          <h2>{usuario.name}</h2>
          <p><strong>Usuario:</strong> {usuario.student_id}</p>
          <p><strong>Clasificación:</strong> {usuario.role}</p>
          <p><strong>Carrera:</strong> {usuario.career}</p>
        </div>

        {/* DERECHA */}
        <div style={{ flex: 1 }}>
          <h3>Descripción</h3>
          <textarea
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            style={{
              width: "100%",
              minHeight: "200px",
              background: "#d9d9d9",
              padding: "15px",
              borderRadius: "8px"
            }}
          />

          <button
            onClick={handleGuardarDescripcion}
            style={{
              marginTop: "20px",
              backgroundColor: "#3d5a80",
              color: "white",
              padding: "10px 30px",
              borderRadius: "20px",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "10px"
            }}
          >
            <Upload size={18} /> Guardar
          </button>

        </div>
      </div>

    </Layout>
  );
}

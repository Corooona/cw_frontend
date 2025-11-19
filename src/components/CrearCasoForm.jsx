import { useState } from "react";

export default function CrearCasoForm({ user, close, actualizar }) {
  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    caso: "",
    enlace: "",
    codigo: Math.random().toString(36).substring(2, 8).toUpperCase(),
    documento: null
  });
  
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFile = e => {
    setForm({ ...form, documento: e.target.files[0] });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    
    const token = localStorage.getItem("token");
    const data = new FormData();
    
    // Solo agregar campos que no sean null
    Object.keys(form).forEach(k => {
      if (form[k] !== null) {
        data.append(k, form[k]);
      }
    });
    
    data.append("id_usuario", user.id);

    try {
      const res = await fetch("http://localhost/cw_posts/create_post.php", {
        method: "POST",
        headers: { "Authorization": "Bearer " + token },
        body: data
      });

      const texto = await res.text();
      console.log("Status:", res.status);
      console.log("Respuesta cruda:", texto);

      if (!texto) {
        alert("Error: El servidor no respondió. Verifica los logs de PHP.");
        setLoading(false);
        return;
      }

      const json = JSON.parse(texto);

      if (json.success) {
        alert(json.message || "Caso creado exitosamente");
        actualizar();
        close();
      } else {
        alert("Error: " + (json.error || "Desconocido"));
        console.error("Detalles:", json);
      }

    } catch (error) {
      console.error("Error completo:", error);
      alert("Error al procesar la respuesta: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2 style={{ marginBottom: "20px" }}>Crear nuevo caso</h2>
      
      <label>Nombre:</label>
      <input 
        name="nombre" 
        value={form.nombre}
        onChange={handleChange} 
        required 
        style={{ width: "100%", marginBottom: "10px", padding: "8px" }} 
      />
      
      <label>Descripción:</label>
      <textarea 
        name="descripcion" 
        value={form.descripcion}
        onChange={handleChange} 
        required 
        style={{ width: "100%", marginBottom: "10px", padding: "8px", minHeight: "60px" }} 
      />
      
      <label>Detalle del caso:</label>
      <textarea 
        name="caso" 
        value={form.caso}
        onChange={handleChange} 
        required 
        style={{ width: "100%", marginBottom: "10px", padding: "8px", minHeight: "80px" }} 
      />
      
      <label>Enlace:</label>
      <input 
        name="enlace" 
        value={form.enlace}
        onChange={handleChange} 
        required 
        style={{ width: "100%", marginBottom: "10px", padding: "8px" }} 
      />
      
      <label>Documento (opcional):</label>
      <input 
        type="file" 
        onChange={handleFile} 
        style={{ marginBottom: "10px" }}
      />
      
      <label>Código del caso:</label>
      <input 
        value={form.codigo} 
        disabled 
        style={{ width: "100%", marginBottom: "20px", padding: "8px", backgroundColor: "#f0f0f0" }} 
      />
      
      <button 
        type="submit"
        disabled={loading}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: loading ? "#ccc" : "#0a2351",
          color: "white",
          borderRadius: "10px",
          border: "none",
          cursor: loading ? "not-allowed" : "pointer",
          width: "100%"
        }}
      >
        {loading ? "Creando..." : "Crear Caso"}
      </button>
    </form>
  );
}
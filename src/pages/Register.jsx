import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [roles, setRoles] = useState([]);
  const [careers, setCareers] = useState([]);

  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [form, setForm] = useState({
    nombres: "",
    apellidoPaterno: "",
    apellidoMaterno: "",
    edad: "",
    correoInstitucional: "",
    name: "",
    email: "",
    student_id: "",
    password: "",
    rol_id: "",
    career_id: "",
  });

  useEffect(() => {
    fetch("http://127.0.0.1:8001/roles")
      .then((res) => res.json())
      .then((data) => setRoles(data));

    fetch("http://127.0.0.1:8001/careers")
      .then((res) => res.json())
      .then((data) => setCareers(data));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
      name:
        name === "nombres" || name === "apellidoPaterno" || name === "apellidoMaterno"
          ? `${form.nombres} ${form.apellidoPaterno} ${form.apellidoMaterno}`
          : prev.name,
      email: name === "correoInstitucional" ? value : prev.email,
    }));
  };

  const handleCancel = () => {
    setForm({
      nombres: "",
      apellidoPaterno: "",
      apellidoMaterno: "",
      edad: "",
      correoInstitucional: "",
      name: "",
      email: "",
      student_id: "",
      password: "",
      rol_id: "",
      career_id: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    const payload = {
      name: form.name,
      email: form.email,
      student_id: form.student_id,
      password: form.password,
      rol_id: Number(form.rol_id),
      career_id: Number(form.career_id),
    };

    try {
      const response = await fetch("http://127.0.0.1:8001/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const err = await response.json();
        setErrorMsg(err.detail || "Error al registrar");
        return;
      }

      setSuccessMsg("Usuario registrado correctamente");
      setTimeout(() => navigate("/"), 1500);

    } catch (error) {
      setErrorMsg("Error de conexión con el servidor");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f5f5f5",
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "20px",
      }}
    >
      <div
        style={{
          backgroundColor: "#0a2351",
          borderRadius: "20px",
          padding: "50px 60px",
          boxShadow: "0 10px 40px rgba(0, 0, 0, 0.3)",
          maxWidth: "900px",
          width: "100%",
        }}
      >
        <h1
          style={{
            color: "white",
            textAlign: "center",
            fontSize: "56px",
            marginBottom: "30px",
            fontWeight: "400",
            fontFamily: "serif",
          }}
        >
          Registro
        </h1>

        <div
          style={{
            backgroundColor: "white",
            borderRadius: "15px",
            padding: "40px 50px",
          }}
        >
          {errorMsg && (
            <p style={{ color: "red", textAlign: "center", marginBottom: 20 }}>
              {errorMsg}
            </p>
          )}

          {successMsg && (
            <p style={{ color: "green", textAlign: "center", marginBottom: 20 }}>
              {successMsg}
            </p>
          )}

          <h2
            style={{
              fontSize: "22px",
              fontWeight: "bold",
              marginBottom: "25px",
              textAlign: "center",
              color: "#333",
            }}
          >
            DATOS PERSONALES
          </h2>

          {/* DATOS PERSONALES */}
          <form onSubmit={handleSubmit}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "20px",
                marginBottom: "25px",
              }}
            >
              <div>
                <input
                  type="text"
                  name="nombres"
                  value={form.nombres}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "12px 15px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                    backgroundColor: "#d9d9d9",
                    fontSize: "16px",
                    outline: "none",
                  }}
                />
                <label style={{ fontSize: "16px", color: "#333" }}>
                  Nombre(s)
                </label>
              </div>

              <div>
                <input
                  type="text"
                  name="apellidoPaterno"
                  value={form.apellidoPaterno}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "12px 15px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                    backgroundColor: "#d9d9d9",
                    fontSize: "16px",
                    outline: "none",
                  }}
                />
                <label style={{ fontSize: "16px", color: "#333" }}>
                  Apellido paterno
                </label>
              </div>
            </div>

            {/* APELLIDO MATERNO + EDAD */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "20px",
                marginBottom: "30px",
              }}
            >
              <div>
                <input
                  type="text"
                  name="apellidoMaterno"
                  value={form.apellidoMaterno}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "12px 15px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                    backgroundColor: "#d9d9d9",
                    fontSize: "16px",
                    outline: "none",
                  }}
                />
                <label style={{ fontSize: "16px", color: "#333" }}>
                  Apellido materno
                </label>
              </div>

              <div>
                <input
                  type="number"
                  name="edad"
                  value={form.edad}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "12px 15px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                    backgroundColor: "#d9d9d9",
                    fontSize: "16px",
                    outline: "none",
                  }}
                />
                <label style={{ fontSize: "16px", color: "#333" }}>Edad</label>
              </div>
            </div>

            {/* DATOS ESCOLARES */}
            <div style={{ borderTop: "2px solid #333", paddingTop: "25px" }}>
              <h2
                style={{
                  fontSize: "22px",
                  fontWeight: "bold",
                  marginBottom: "20px",
                  color: "#893232ff",
                }}
              >
                DATOS ADICIONALES
              </h2>

              {/* CORREO */}
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: "16px", marginBottom: 5 }}>
                  Correo institucional:
                </label>
                <input
                  type="email"
                  name="correoInstitucional"
                  value={form.correoInstitucional}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "12px 15px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                    backgroundColor: "#d9d9d9",
                  }}
                />
              </div>

              {/* MATRICULA */}
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: "16px", marginBottom: 5 }}>
                  Matrícula:
                </label>
                <input
                  type="text"
                  name="student_id"
                  value={form.student_id}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "12px 15px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                    backgroundColor: "#d9d9d9",
                  }}
                />
              </div>

              {/* PASSWORD */}
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: "16px", marginBottom: 5 }}>
                  Contraseña:
                </label>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "12px 15px",
                    borderRadius: "8px",
                    border: "1px solid #ccc",
                    backgroundColor: "#d9d9d9",
                  }}
                />
              </div>

              {/* ROL */}
              <div style={{ marginBottom: 20 }}>
                <label>Rol:</label>
                <select
                  name="rol_id"
                  value={form.rol_id}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "8px",
                    backgroundColor: "#d9d9d9",
                  }}
                >
                  <option value="">Seleccione una opción</option>
                  {roles.map((r) => (
                    <option value={r.id} key={r.id}>
                      {r.role_name}
                    </option>
                  ))}
                </select>
              </div>

              {/* CARRERA */}
              <div style={{ marginBottom: 20 }}>
                <label>Carrera:</label>
                <select
                  name="career_id"
                  value={form.career_id}
                  onChange={handleChange}
                  style={{
                    width: "100%",
                    padding: "10px",
                    borderRadius: "8px",
                    backgroundColor: "#d9d9d9",
                  }}
                >
                  <option value="">Seleccione una opción</option>
                  {careers.map((c) => (
                    <option value={c.id} key={c.id}>
                      {c.career_name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* BOTONES */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "20px",
                marginTop: "35px",
              }}
            >
              <button
                type="button"
                onClick={handleCancel}
                style={{
                  backgroundColor: "#dc3545",
                  color: "white",
                  padding: "12px 45px",
                  borderRadius: "30px",
                  border: "none",
                  fontSize: "18px",
                  cursor: "pointer",
                }}
              >
                Cancelar
              </button>

              <button
                type="submit"
                style={{
                  backgroundColor: "#3d5a80",
                  color: "white",
                  padding: "12px 45px",
                  borderRadius: "30px",
                  border: "none",
                  fontSize: "18px",
                  cursor: "pointer",
                }}
              >
                Registrar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

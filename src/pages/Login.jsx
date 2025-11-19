import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");

    try {
      const response = await fetch("http://localhost:8001/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          student_id: studentId,
          password: password,
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        setErrorMsg(err.detail || "Error de autenticación");
        return;
      }

      const token = await response.json();

      // Guardamos el token
      localStorage.setItem("token", token);

      // Redirigimos al panel
      navigate("/inicio"); 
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
      }}
    >
      <div
        style={{
          backgroundColor: "#0a2351",
          borderRadius: "20px",
          padding: "60px 80px",
          boxShadow: "0 10px 40px rgba(0, 0, 0, 0.3)",
          maxWidth: "500px",
          width: "100%",
        }}
      >
        <h1
          style={{
            color: "white",
            textAlign: "center",
            fontSize: "48px",
            marginBottom: "10px",
            fontWeight: "400",
            fontFamily: "serif",
          }}
        >
          Bienvenidos
        </h1>

        <h2
          style={{
            color: "white",
            textAlign: "center",
            fontSize: "24px",
            marginBottom: "40px",
            fontWeight: "300",
            letterSpacing: "2px",
          }}
        >
          INICIAR SESIÓN
        </h2>

        <div
          style={{
            backgroundColor: "white",
            borderRadius: "15px",
            padding: "40px",
            marginBottom: "30px",
          }}
        >
          {errorMsg && (
            <p style={{ color: "red", marginBottom: "15px", textAlign: "center" }}>
              {errorMsg}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            {/* USUARIO */}
            <div style={{ marginBottom: "25px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "18px",
                  marginBottom: "8px",
                  color: "#333",
                }}
              >
                Matrícula
              </label>
              <input
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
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
            </div>

            {/* PASSWORD */}
            <div style={{ marginBottom: "30px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "18px",
                  marginBottom: "8px",
                  color: "#333",
                }}
              >
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
            </div>

            <div style={{ textAlign: "center", marginBottom: "20px" }}>
              <button
                type="submit"
                style={{
                  backgroundColor: "#3d5a80",
                  color: "white",
                  padding: "14px 60px",
                  borderRadius: "30px",
                  border: "none",
                  fontSize: "18px",
                  cursor: "pointer",
                  fontWeight: "300",
                }}
              >
                Iniciar sesión
              </button>
            </div>

            <div style={{ textAlign: "center" }}>
              <a
                href="#"
                style={{
                  color: "#333",
                  textDecoration: "underline",
                  fontSize: "16px",
                }}
              >
                ¿Olvidaste tu contraseña?
              </a>
            </div>
          </form>
        </div>

        <div style={{ textAlign: "center" }}>
          <p
            style={{
              color: "white",
              fontSize: "18px",
              marginBottom: "15px",
            }}
          >
            ¿No tienes cuenta?
          </p>

          <button
            onClick={() => navigate("/register")}
            style={{
              backgroundColor: "#4a90e2",
              color: "white",
              padding: "12px 50px",
              borderRadius: "30px",
              border: "none",
              fontSize: "18px",
              cursor: "pointer",
              fontWeight: "300",
            }}
          >
            Registrarse
          </button>
        </div>
      </div>
    </div>
  );
}

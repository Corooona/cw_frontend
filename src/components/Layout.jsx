import { useState } from "react";
import { Bell, LogOut, ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Layout({ children, active }) {
    const [menuCollapsed, setMenuCollapsed] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");   // Borra sesión
        navigate("/");                      // Regresa al login o inicio
    };

    const menuItems = [
        { id: "perfil", label: "Mi perfil", route: "/inicio" },
        { id: "panel", label: "Panel general", route: "/panel" },
        { id: "casos", label: "Mis casos", route: "/mis-casos" },
        { id: "asignaciones", label: "Asignaciones", route: "/asignaciones" }
    ];

    return (
        <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>
            
            {/* HEADER */}
            <div style={{
                backgroundColor: "#0a2351",
                padding: "15px 30px",
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "center",
                gap: "20px",
                cursor: "pointer"
            }}>
                <Bell size={24} color="white" />

                {/* LOGOUT FUNCIONAL */}
                <LogOut size={24} color="white" onClick={handleLogout} />
            </div>

            <div style={{ display: "flex", flex: 1 }}>
                
                {/* SIDEBAR */}
                <div style={{
                    width: menuCollapsed ? "60px" : "260px",
                    backgroundColor: "#d4dce8",
                    transition: "0.3s ease",
                    position: "relative"
                }}>

                    <div style={{ paddingTop: "20px" }}>
                        {menuItems.map(item => (
                            <div
                                key={item.id}
                                onClick={() => navigate(item.route)}
                                style={{
                                    padding: "15px 25px",
                                    backgroundColor: active === item.id ? "#5b7ba6" : "transparent",
                                    color: active === item.id ? "white" : "#333",
                                    cursor: "pointer",
                                    whiteSpace: "nowrap",
                                    overflow: "hidden"
                                }}
                            >
                                {!menuCollapsed && item.label}
                            </div>
                        ))}
                    </div>

                    {/* BOTÓN COLAPSAR */}
                    <div
                        onClick={() => setMenuCollapsed(!menuCollapsed)}
                        style={{
                            position: "absolute",
                            right: "-15px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            backgroundColor: "#5b7ba6",
                            borderRadius: "50%",
                            width: "30px",
                            height: "30px",
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            cursor: "pointer"
                        }}
                    >
                        <ChevronLeft
                            size={20}
                            color="white"
                            style={{
                                transform: menuCollapsed ? "rotate(180deg)" : "rotate(0deg)",
                                transition: "0.3s ease"
                            }}
                        />
                    </div>
                </div>

                {/* CONTENIDO PRINCIPAL */}
                <div style={{ flex: 1, backgroundColor: "white", overflowY: "auto" }}>
                    {children}
                </div>

            </div>
        </div>
    );
}

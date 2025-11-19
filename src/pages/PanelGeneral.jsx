import Layout from "../components/Layout";
import { useEffect, useState } from "react";
import { Search, PlusCircle } from "lucide-react";
import Modal from "../components/Modal";
import CrearCasoForm from "../components/CrearCasoForm";

export default function PanelGeneral() {
    const [searchTerm, setSearchTerm] = useState("");
    const [casos, setCasos] = useState([]);
    const [user, setUser] = useState(null);
    const [showModal, setShowModal] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("token");

        // Cargar datos del usuario
        fetch("http://127.0.0.1:8001/me", {
            headers: { "Authorization": "Bearer " + token }
        })
            .then(res => res.json())
            .then(data => setUser(data));

        // Cargar posts
        fetch("http://localhost/cw_posts/get_posts.php", {
            headers: { "Authorization": "Bearer " + token }
        })
            .then(res => res.json())
            .then(data => setCasos(data));
    }, []);

    const recargarCasos = () => {
        const token = localStorage.getItem("token");

        fetch("http://localhost/cw_posts/get_posts.php", {
            headers: { "Authorization": "Bearer " + token }
        })
            .then(res => res.json())
            .then(data => setCasos(data));
    };

    const unirmeApost = async (id_post) => {
        const token = localStorage.getItem("token");

        const res = await fetch("http://localhost/cw_posts/join_posts.php", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({ id_post })
        });

        const data = await res.json();

        alert(data.message || data.error);

        // Recargar la tabla después de unirse
        recargarCasos();
    };


    return (
        <Layout active="panel">
            <div style={{
                backgroundColor: '#b8c5d9', padding: '25px 40px',
                display: "flex", justifyContent: "space-between", alignItems: "center"
            }}>
                <h1 style={{ fontSize: '36px', color: '#0a2351' }}>Panel General</h1>

                {user?.rol_id === 2 && (
                    <button
                        onClick={() => setShowModal(true)}
                        style={{
                            backgroundColor: "#0a2351",
                            color: "white",
                            padding: "10px 20px",
                            borderRadius: "20px",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px"
                        }}
                    >
                        <PlusCircle size={20} /> Crear Caso
                    </button>
                )}
            </div>

            <div style={{ padding: "30px 40px" }}>
                <table style={{ width: "100%" }}>
                    <thead>
                        <tr style={{ backgroundColor: "#0a2351", color: "white" }}>
                            <th>Nombre</th>
                            <th>Descripción</th>
                            <th>Código</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {casos.map(caso => (
                            <tr key={caso.id}>
                                <td>{caso.nombre}</td>
                                <td>{caso.descripcion}</td>
                                <td>{caso.codigo}</td>
                                <td>
                                    <button
                                        onClick={() => unirmeApost(caso.id)}
                                        style={{
                                            backgroundColor: "#5b7ba6",
                                            padding: "8px 20px",
                                            color: "white",
                                            borderRadius: "20px"
                                        }}
                                    >
                                        UNIRME
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {showModal && (
                <Modal onClose={() => setShowModal(false)}>
                    <CrearCasoForm
                        user={user}
                        close={() => setShowModal(false)}
                        actualizar={recargarCasos}
                    />
                </Modal>
            )}
        </Layout>
    );
}

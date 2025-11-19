import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

import MiPerfil from "./pages/MiPerfil";
import PanelGeneral from "./pages/PanelGeneral";
import MisCasos
 from "./pages/MisCasos";
import { MisPosts } from "./pages/MisPosts";
import Login from "./pages/Login";
import Register from "./pages/Register";



function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/inicio" element={<MiPerfil />} />
          <Route path="/panel" element={<PanelGeneral />} />
          <Route path="/mis-casos" element={<PanelGeneral />} />

          <Route path="/mis-posts" element={<MisPosts />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

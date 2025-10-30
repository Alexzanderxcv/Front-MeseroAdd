import "./App.css";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./apps/Login/LoginPage/LoginPage";
import { DashboardPage } from "./apps/home/pages";
import { MeseroDashboardPage } from "./apps/mesero/pages/MeseroDashboardPage";
import ClientesPage from "./apps/mesero/pages/ClientesPage";
import DetallesPage from "./apps/mesero/pages/DetallesPage";
import MenuPage from "./apps/mesero/pages/MenuPage";
import MesasPage from "./apps/mesero/pages/MesasPage";
import PedidosPage from "./apps/mesero/pages/PedidosPage";
import ReservasPage from "./apps/mesero/pages/ReservasPage";


function App() {
  const token = localStorage.getItem("token");

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginPage />} />

        {/** Dashboard Admin */}
        <Route
          path="/dashboard"
          element={token ? <DashboardPage /> : <Navigate to="/login" />}
        />

        {/** Dashboard Mesero */}
        <Route
          path="/mesero/*"
          element={token ? <MeseroDashboardPage /> : <Navigate to="/login" />}
        >
          <Route path="menu" element={<MenuPage />} />
          <Route path="clientes" element={<ClientesPage />} />
          <Route path="pedidos" element={<PedidosPage />} />
          <Route path="mesas" element={<MesasPage />} />
          <Route path="detalles" element={<DetallesPage />} />
          <Route path="reservas" element={<ReservasPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

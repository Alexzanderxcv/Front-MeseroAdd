import React, { useEffect, useState } from "react";
import { SidebarMesero } from "../../mesero/componets/SidebarMesero";
import { Outlet, useNavigate } from "react-router-dom";
import enviroments from "../../../enviroments";

export const MeseroDashboardPage: React.FC = () => {
  const [stats, setStats] = useState({
    clientes: 0,
    pedidos: 0,
    mesas: 0,
    reservas: 0,
  });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [clientes, pedidos, mesas, reservas] = await Promise.all([
          fetch(`${enviroments.apiPathBase}${enviroments.apiClientes}`).then((r) => r.json()),
          fetch(`${enviroments.apiPathBase}${enviroments.apiPedidos}`).then((r) => r.json()),
          fetch(`${enviroments.apiPathBase}${enviroments.apiMesas}`).then((r) => r.json()),
          fetch(`${enviroments.apiPathBase}${enviroments.apiReservas}`).then((r) => r.json()),
        ]);

        setStats({
          clientes: clientes.length || 0,
          pedidos: pedidos.length || 0,
          mesas: mesas.length || 0,
          reservas: reservas.length || 0,
        });
      } catch (error) {
        console.error("Error al cargar estadísticas:", error);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <SidebarMesero />

      {/* Contenido principal */}
      <main className="flex-1 p-6 overflow-y-auto">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">Panel del Mesero</h1>

        {/* --- Panel Resumen --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div
            onClick={() => navigate("/dashboard/mesero/clientes")}
            className="bg-white shadow rounded-lg p-4 cursor-pointer hover:shadow-md transition"
          >
            <h2 className="text-gray-500 text-sm">Clientes</h2>
            <p className="text-2xl font-bold text-blue-600">{stats.clientes}</p>
          </div>

          <div
            onClick={() => navigate("/dashboard/mesero/pedidos")}
            className="bg-white shadow rounded-lg p-4 cursor-pointer hover:shadow-md transition"
          >
            <h2 className="text-gray-500 text-sm">Pedidos</h2>
            <p className="text-2xl font-bold text-green-600">{stats.pedidos}</p>
          </div>

          <div
            onClick={() => navigate("/dashboard/mesero/mesas")}
            className="bg-white shadow rounded-lg p-4 cursor-pointer hover:shadow-md transition"
          >
            <h2 className="text-gray-500 text-sm">Mesas</h2>
            <p className="text-2xl font-bold text-yellow-600">{stats.mesas}</p>
          </div>

          <div
            onClick={() => navigate("/dashboard/mesero/reservas")}
            className="bg-white shadow rounded-lg p-4 cursor-pointer hover:shadow-md transition"
          >
            <h2 className="text-gray-500 text-sm">Reservas</h2>
            <p className="text-2xl font-bold text-purple-600">{stats.reservas}</p>
          </div>
        </div>

        {/* --- Outlet para páginas (Clientes, Pedidos, etc.) --- */}
        <Outlet />
      </main>
    </div>
  );
};

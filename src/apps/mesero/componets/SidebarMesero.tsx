import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../../assets/Logo.png";

export const SidebarMesero: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const links = [
    { to: "/mesero/menu", label: "Catálogo de Menú" },
    { to: "/mesero/clientes", label: "Clientes" },
    { to: "/mesero/pedidos", label: "Pedidos" },
    { to: "/mesero/mesas", label: "Mesas" },
    { to: "/mesero/detalles", label: "Detalles Pedido" },
    { to: "/mesero/reservas", label: "Reservas" },
  ];

  return (
    <aside className="w-64 bg-white shadow-md p-5 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-center mb-8">
          <img src={logo} alt="MesaGo Logo" className="w-32" />
        </div>
        <nav className="space-y-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `block px-4 py-2 rounded-lg font-medium ${
                  isActive ? "bg-blue-500 text-white" : "text-gray-700 hover:bg-blue-100"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>
      <button
        onClick={handleLogout}
        className="bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
      >
        Cerrar Sesión
      </button>
    </aside>
  );
};

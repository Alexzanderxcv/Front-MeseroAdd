import { useEffect, useState } from "react";
import enviroments from "../../../enviroments";

interface Cliente {
  id_cliente: number;
  nombre: string;
  email: string;
  telefono: string;
  observaciones: string;
}

const ClientesPage = () => {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [nuevoCliente, setNuevoCliente] = useState<Partial<Cliente>>({});
  const apiUrl = `${enviroments.apiPathBase}${enviroments.apiClientes}`;

  // 🔹 Cargar lista al montar el componente
  useEffect(() => {
    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => setClientes(data))
      .catch((err) => console.error("Error al cargar clientes:", err));
  }, []);

  // 🔹 Crear cliente
  const crearCliente = async () => {
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nuevoCliente),
    });

    if (res.ok) {
      const clienteCreado = await res.json();
      setClientes([...clientes, clienteCreado]);
      setNuevoCliente({});
    }
  };

  // 🔹 Eliminar cliente
  const eliminarCliente = async (id: number) => {
    await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
    setClientes(clientes.filter((c) => c.id_cliente !== id));
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Clientes</h1>

      {/* Tabla */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th>ID</th>
            <th>Nombre</th>
            <th>Email</th>
            <th>Teléfono</th>
            <th>Observaciones</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {clientes.map((c) => (
            <tr key={c.id_cliente}>
              <td>{c.id_cliente}</td>
              <td>{c.nombre}</td>
              <td>{c.email}</td>
              <td>{c.telefono}</td>
              <td>{c.observaciones}</td>
              <td>
                <button
                  onClick={() => eliminarCliente(c.id_cliente)}
                  className="text-red-600 hover:underline"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Formulario */}
      <div className="mt-6">
        <h2 className="text-lg font-semibold mb-2">Agregar nuevo cliente</h2>
        <div className="flex flex-wrap gap-2">
          <input
            placeholder="Nombre"
            value={nuevoCliente.nombre || ""}
            onChange={(e) =>
              setNuevoCliente({ ...nuevoCliente, nombre: e.target.value })
            }
            className="border p-2"
          />
          <input
            placeholder="Email"
            value={nuevoCliente.email || ""}
            onChange={(e) =>
              setNuevoCliente({ ...nuevoCliente, email: e.target.value })
            }
            className="border p-2"
          />
          <input
            placeholder="Teléfono"
            value={nuevoCliente.telefono || ""}
            onChange={(e) =>
              setNuevoCliente({ ...nuevoCliente, telefono: e.target.value })
            }
            className="border p-2"
          />
          <input
            placeholder="Observaciones"
            value={nuevoCliente.observaciones || ""}
            onChange={(e) =>
              setNuevoCliente({
                ...nuevoCliente,
                observaciones: e.target.value,
              })
            }
            className="border p-2 w-64"
          />
          <button
            onClick={crearCliente}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Crear
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClientesPage;

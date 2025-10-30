import { useEffect, useState } from "react";
import enviroments from "../../../enviroments";

interface Pedido {
  id_pedido: number;
  estado: string;
  fecha: string;
  tiempo_preparado: number;
  total: number;
  id_cliente: number;
  id_mesa: number;
  id_trabajador: number;
}

const PedidosPage = () => {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [nuevoPedido, setNuevoPedido] = useState<Partial<Pedido>>({});
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const apiUrl = `${enviroments.apiPathBase}${enviroments.apiPedidos}`;

  // 🔹 Cargar lista de pedidos
  useEffect(() => {
    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => setPedidos(data))
      .catch((err) => console.error("Error al cargar pedidos:", err));
  }, []);

  // 🔹 Crear pedido
  const crearPedido = async () => {
    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoPedido),
      });
      if (res.ok) {
        const pedidoCreado = await res.json();
        setPedidos([...pedidos, pedidoCreado]);
        setNuevoPedido({});
      }
    } catch (err) {
      console.error("Error al crear pedido:", err);
    }
  };

  // 🔹 Eliminar pedido
  const eliminarPedido = async (id: number) => {
    await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
    setPedidos(pedidos.filter((p) => p.id_pedido !== id));
  };

  // 🔹 Actualizar pedido
  const actualizarPedido = async (id: number) => {
    try {
      const res = await fetch(`${apiUrl}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoPedido),
      });
      if (res.ok) {
        const actualizado = await res.json();
        setPedidos(
          pedidos.map((p) => (p.id_pedido === id ? actualizado : p))
        );
        setNuevoPedido({});
        setEditandoId(null);
      }
    } catch (err) {
      console.error("Error al actualizar pedido:", err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Pedidos</h1>

      {/* Tabla */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th>ID</th>
            <th>Estado</th>
            <th>Fecha</th>
            <th>Tiempo (min)</th>
            <th>Total</th>
            <th>ID Cliente</th>
            <th>ID Mesa</th>
            <th>ID Trabajador</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {pedidos.map((p) => (
            <tr key={p.id_pedido}>
              <td>{p.id_pedido}</td>
              <td>{p.estado}</td>
              <td>{new Date(p.fecha).toLocaleString()}</td>
              <td>{p.tiempo_preparado}</td>
              <td>S/. {p.total.toFixed(2)}</td>
              <td>{p.id_cliente}</td>
              <td>{p.id_mesa}</td>
              <td>{p.id_trabajador}</td>
              <td>
                <button
                  onClick={() => {
                    setEditandoId(p.id_pedido);
                    setNuevoPedido(p);
                  }}
                  className="text-blue-600 hover:underline mr-2"
                >
                  Editar
                </button>
                <button
                  onClick={() => eliminarPedido(p.id_pedido)}
                  className="text-red-600 hover:underline"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Formulario de creación / edición */}
      <div className="mt-6">
        <h2 className="text-lg font-semibold mb-2">
          {editandoId ? "Editar Pedido" : "Agregar Pedido"}
        </h2>

        <div className="flex flex-wrap gap-2">
          <input
            placeholder="Estado"
            value={nuevoPedido.estado || ""}
            onChange={(e) =>
              setNuevoPedido({ ...nuevoPedido, estado: e.target.value })
            }
            className="border p-2"
          />
          <input
            type="datetime-local"
            placeholder="Fecha"
            value={
              nuevoPedido.fecha
                ? new Date(nuevoPedido.fecha).toISOString().slice(0, 16)
                : ""
            }
            onChange={(e) =>
              setNuevoPedido({ ...nuevoPedido, fecha: e.target.value })
            }
            className="border p-2"
          />
          <input
            type="number"
            placeholder="Tiempo preparado (min)"
            value={nuevoPedido.tiempo_preparado || ""}
            onChange={(e) =>
              setNuevoPedido({
                ...nuevoPedido,
                tiempo_preparado: Number(e.target.value),
              })
            }
            className="border p-2 w-40"
          />
          <input
            type="number"
            step="0.01"
            placeholder="Total"
            value={nuevoPedido.total || ""}
            onChange={(e) =>
              setNuevoPedido({ ...nuevoPedido, total: Number(e.target.value) })
            }
            className="border p-2 w-32"
          />
          <input
            type="number"
            placeholder="ID Cliente"
            value={nuevoPedido.id_cliente || ""}
            onChange={(e) =>
              setNuevoPedido({
                ...nuevoPedido,
                id_cliente: Number(e.target.value),
              })
            }
            className="border p-2 w-32"
          />
          <input
            type="number"
            placeholder="ID Mesa"
            value={nuevoPedido.id_mesa || ""}
            onChange={(e) =>
              setNuevoPedido({
                ...nuevoPedido,
                id_mesa: Number(e.target.value),
              })
            }
            className="border p-2 w-32"
          />
          <input
            type="number"
            placeholder="ID Trabajador"
            value={nuevoPedido.id_trabajador || ""}
            onChange={(e) =>
              setNuevoPedido({
                ...nuevoPedido,
                id_trabajador: Number(e.target.value),
              })
            }
            className="border p-2 w-36"
          />

          {editandoId ? (
            <button
              onClick={() => actualizarPedido(editandoId)}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Guardar Cambios
            </button>
          ) : (
            <button
              onClick={crearPedido}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Crear Pedido
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PedidosPage;

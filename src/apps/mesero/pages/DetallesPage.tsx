import { useEffect, useState } from "react";
import enviroments from "../../../enviroments";

interface DetallePedido {
  id_detalle: number;
  cantidad: number;
  precio_unitario: number;
  sub_total: number;
  id_menu: number;
  id_pedido: number;
}

const DetallesPage = () => {
  const [detalles, setDetalles] = useState<DetallePedido[]>([]);
  const [nuevoDetalle, setNuevoDetalle] = useState<Partial<DetallePedido>>({});
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const apiUrl = `${enviroments.apiPathBase}${enviroments.apiDetalles}`;

  // 🔹 Cargar todos los detalles al montar
  useEffect(() => {
    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => setDetalles(data))
      .catch((err) => console.error("Error al cargar detalles:", err));
  }, []);

  // 🔹 Crear nuevo detalle
  const crearDetalle = async () => {
    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoDetalle),
      });
      if (res.ok) {
        const creado = await res.json();
        setDetalles([...detalles, creado]);
        setNuevoDetalle({});
      }
    } catch (err) {
      console.error("Error al crear detalle:", err);
    }
  };

  // 🔹 Eliminar detalle
  const eliminarDetalle = async (id: number) => {
    await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
    setDetalles(detalles.filter((d) => d.id_detalle !== id));
  };

  // 🔹 Actualizar detalle
  const actualizarDetalle = async (id: number) => {
    try {
      const res = await fetch(`${apiUrl}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoDetalle),
      });
      if (res.ok) {
        const actualizado = await res.json();
        setDetalles(
          detalles.map((d) => (d.id_detalle === id ? actualizado : d))
        );
        setNuevoDetalle({});
        setEditandoId(null);
      }
    } catch (err) {
      console.error("Error al actualizar detalle:", err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Detalles de Pedido</h1>

      {/* Tabla */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th>ID</th>
            <th>Cantidad</th>
            <th>Precio Unitario</th>
            <th>Sub Total</th>
            <th>ID Menú</th>
            <th>ID Pedido</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {detalles.map((d) => (
            <tr key={d.id_detalle}>
              <td>{d.id_detalle}</td>
              <td>{d.cantidad}</td>
              <td>{d.precio_unitario}</td>
              <td>{d.sub_total}</td>
              <td>{d.id_menu}</td>
              <td>{d.id_pedido}</td>
              <td>
                <button
                  onClick={() => {
                    setEditandoId(d.id_detalle);
                    setNuevoDetalle(d);
                  }}
                  className="text-blue-600 hover:underline mr-2"
                >
                  Editar
                </button>
                <button
                  onClick={() => eliminarDetalle(d.id_detalle)}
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
        <h2 className="text-lg font-semibold mb-2">
          {editandoId ? "Editar Detalle" : "Agregar Detalle"}
        </h2>

        <div className="flex flex-wrap gap-2">
          <input
            type="number"
            placeholder="Cantidad"
            value={nuevoDetalle.cantidad || ""}
            onChange={(e) =>
              setNuevoDetalle({ ...nuevoDetalle, cantidad: Number(e.target.value) })
            }
            className="border p-2 w-32"
          />
          <input
            type="number"
            placeholder="Precio Unitario"
            value={nuevoDetalle.precio_unitario || ""}
            onChange={(e) =>
              setNuevoDetalle({
                ...nuevoDetalle,
                precio_unitario: Number(e.target.value),
              })
            }
            className="border p-2 w-40"
          />
          <input
            type="number"
            placeholder="Sub Total"
            value={nuevoDetalle.sub_total || ""}
            onChange={(e) =>
              setNuevoDetalle({ ...nuevoDetalle, sub_total: Number(e.target.value) })
            }
            className="border p-2 w-40"
          />
          <input
            type="number"
            placeholder="ID Menú"
            value={nuevoDetalle.id_menu || ""}
            onChange={(e) =>
              setNuevoDetalle({ ...nuevoDetalle, id_menu: Number(e.target.value) })
            }
            className="border p-2 w-32"
          />
          <input
            type="number"
            placeholder="ID Pedido"
            value={nuevoDetalle.id_pedido || ""}
            onChange={(e) =>
              setNuevoDetalle({ ...nuevoDetalle, id_pedido: Number(e.target.value) })
            }
            className="border p-2 w-32"
          />

          {editandoId ? (
            <button
              onClick={() => actualizarDetalle(editandoId)}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Guardar Cambios
            </button>
          ) : (
            <button
              onClick={crearDetalle}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Crear Detalle
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default DetallesPage;

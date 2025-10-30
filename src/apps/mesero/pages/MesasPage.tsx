import { useEffect, useState } from "react";
import enviroments from "../../../enviroments";

interface Mesa {
  id_mesa: number;
  capacidad: number;
  estado: string;
  numero: number;
}

const MesasPage = () => {
  const [mesas, setMesas] = useState<Mesa[]>([]);
  const [nuevaMesa, setNuevaMesa] = useState<Partial<Mesa>>({});
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const apiUrl = `${enviroments.apiPathBase}${enviroments.apiMesas}`;

  // 🔹 Cargar todas las mesas al montar el componente
  useEffect(() => {
    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => setMesas(data))
      .catch((err) => console.error("Error al cargar mesas:", err));
  }, []);

  // 🔹 Crear mesa
  const crearMesa = async () => {
    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevaMesa),
      });
      if (res.ok) {
        const mesaCreada = await res.json();
        setMesas([...mesas, mesaCreada]);
        setNuevaMesa({});
      }
    } catch (err) {
      console.error("Error al crear mesa:", err);
    }
  };

  // 🔹 Eliminar mesa
  const eliminarMesa = async (id: number) => {
    await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
    setMesas(mesas.filter((m) => m.id_mesa !== id));
  };

  // 🔹 Actualizar mesa
  const actualizarMesa = async (id: number) => {
    try {
      const res = await fetch(`${apiUrl}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevaMesa),
      });
      if (res.ok) {
        const actualizada = await res.json();
        setMesas(mesas.map((m) => (m.id_mesa === id ? actualizada : m)));
        setNuevaMesa({});
        setEditandoId(null);
      }
    } catch (err) {
      console.error("Error al actualizar mesa:", err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Mesas</h1>

      {/* Tabla */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th>ID</th>
            <th>Número</th>
            <th>Capacidad</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {mesas.map((m) => (
            <tr key={m.id_mesa}>
              <td>{m.id_mesa}</td>
              <td>{m.numero}</td>
              <td>{m.capacidad}</td>
              <td>{m.estado}</td>
              <td>
                <button
                  onClick={() => {
                    setEditandoId(m.id_mesa);
                    setNuevaMesa(m);
                  }}
                  className="text-blue-600 hover:underline mr-2"
                >
                  Editar
                </button>
                <button
                  onClick={() => eliminarMesa(m.id_mesa)}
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
          {editandoId ? "Editar Mesa" : "Agregar Mesa"}
        </h2>

        <div className="flex flex-wrap gap-2">
          <input
            type="number"
            placeholder="Número"
            value={nuevaMesa.numero || ""}
            onChange={(e) =>
              setNuevaMesa({ ...nuevaMesa, numero: Number(e.target.value) })
            }
            className="border p-2 w-32"
          />
          <input
            type="number"
            placeholder="Capacidad"
            value={nuevaMesa.capacidad || ""}
            onChange={(e) =>
              setNuevaMesa({ ...nuevaMesa, capacidad: Number(e.target.value) })
            }
            className="border p-2 w-32"
          />
          <input
            type="text"
            placeholder="Estado"
            value={nuevaMesa.estado || ""}
            onChange={(e) =>
              setNuevaMesa({ ...nuevaMesa, estado: e.target.value })
            }
            className="border p-2 w-40"
          />

          {editandoId ? (
            <button
              onClick={() => actualizarMesa(editandoId)}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Guardar Cambios
            </button>
          ) : (
            <button
              onClick={crearMesa}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Crear Mesa
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MesasPage;

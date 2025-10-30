import { useEffect, useState } from "react";
import enviroments from "../../../enviroments";

interface Reserva {
  id_reserva: number;
  estado: string;
  fecha_reserva: string;
  hora: string;
  numero_personas: number;
  id_cliente: number;
  id_mesa: number;
  id_trabajador: number;
}

const ReservasPage = () => {
  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [nuevaReserva, setNuevaReserva] = useState<Partial<Reserva>>({});
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const apiUrl = `${enviroments.apiPathBase}${enviroments.apiReservas}`;

  // 🔹 Cargar todas las reservas
  useEffect(() => {
    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => setReservas(data))
      .catch((err) => console.error("Error al cargar reservas:", err));
  }, []);

  // 🔹 Crear reserva
  const crearReserva = async () => {
    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevaReserva),
      });
      if (res.ok) {
        const creada = await res.json();
        setReservas([...reservas, creada]);
        setNuevaReserva({});
      }
    } catch (err) {
      console.error("Error al crear reserva:", err);
    }
  };

  // 🔹 Eliminar reserva
  const eliminarReserva = async (id: number) => {
    await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
    setReservas(reservas.filter((r) => r.id_reserva !== id));
  };

  // 🔹 Actualizar reserva
  const actualizarReserva = async (id: number) => {
    try {
      const res = await fetch(`${apiUrl}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevaReserva),
      });
      if (res.ok) {
        const actualizada = await res.json();
        setReservas(
          reservas.map((r) => (r.id_reserva === id ? actualizada : r))
        );
        setNuevaReserva({});
        setEditandoId(null);
      }
    } catch (err) {
      console.error("Error al actualizar reserva:", err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Gestión de Reservas</h1>

      {/* Tabla */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th>ID</th>
            <th>Estado</th>
            <th>Fecha</th>
            <th>Hora</th>
            <th>Personas</th>
            <th>ID Cliente</th>
            <th>ID Mesa</th>
            <th>ID Trabajador</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {reservas.map((r) => (
            <tr key={r.id_reserva}>
              <td>{r.id_reserva}</td>
              <td>{r.estado}</td>
              <td>{r.fecha_reserva}</td>
              <td>{r.hora}</td>
              <td>{r.numero_personas}</td>
              <td>{r.id_cliente}</td>
              <td>{r.id_mesa}</td>
              <td>{r.id_trabajador}</td>
              <td>
                <button
                  onClick={() => {
                    setEditandoId(r.id_reserva);
                    setNuevaReserva(r);
                  }}
                  className="text-blue-600 hover:underline mr-2"
                >
                  Editar
                </button>
                <button
                  onClick={() => eliminarReserva(r.id_reserva)}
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
          {editandoId ? "Editar Reserva" : "Agregar Reserva"}
        </h2>

        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Estado"
            value={nuevaReserva.estado || ""}
            onChange={(e) =>
              setNuevaReserva({ ...nuevaReserva, estado: e.target.value })
            }
            className="border p-2 w-32"
          />
          <input
            type="date"
            placeholder="Fecha"
            value={nuevaReserva.fecha_reserva || ""}
            onChange={(e) =>
              setNuevaReserva({ ...nuevaReserva, fecha_reserva: e.target.value })
            }
            className="border p-2 w-40"
          />
          <input
            type="time"
            placeholder="Hora"
            value={nuevaReserva.hora || ""}
            onChange={(e) =>
              setNuevaReserva({ ...nuevaReserva, hora: e.target.value })
            }
            className="border p-2 w-32"
          />
          <input
            type="number"
            placeholder="N° Personas"
            value={nuevaReserva.numero_personas || ""}
            onChange={(e) =>
              setNuevaReserva({
                ...nuevaReserva,
                numero_personas: Number(e.target.value),
              })
            }
            className="border p-2 w-40"
          />
          <input
            type="number"
            placeholder="ID Cliente"
            value={nuevaReserva.id_cliente || ""}
            onChange={(e) =>
              setNuevaReserva({
                ...nuevaReserva,
                id_cliente: Number(e.target.value),
              })
            }
            className="border p-2 w-40"
          />
          <input
            type="number"
            placeholder="ID Mesa"
            value={nuevaReserva.id_mesa || ""}
            onChange={(e) =>
              setNuevaReserva({
                ...nuevaReserva,
                id_mesa: Number(e.target.value),
              })
            }
            className="border p-2 w-32"
          />
          <input
            type="number"
            placeholder="ID Trabajador"
            value={nuevaReserva.id_trabajador || ""}
            onChange={(e) =>
              setNuevaReserva({
                ...nuevaReserva,
                id_trabajador: Number(e.target.value),
              })
            }
            className="border p-2 w-40"
          />

          {editandoId ? (
            <button
              onClick={() => actualizarReserva(editandoId)}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Guardar Cambios
            </button>
          ) : (
            <button
              onClick={crearReserva}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Crear Reserva
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReservasPage;

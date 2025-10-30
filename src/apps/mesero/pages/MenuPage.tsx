import { useEffect, useState } from "react";
import enviroments from "../../../enviroments";

interface Menu {
  id_menu: number;
  descripcion: string;
  estado: string;
  nombre: string;
  precio: number;
  stock: number;
  id_categoria_menu: number;
}

const MenuPage = () => {
  const [menus, setMenus] = useState<Menu[]>([]);
  const [nuevoMenu, setNuevoMenu] = useState<Partial<Menu>>({});
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const apiUrl = `${enviroments.apiPathBase}${enviroments.apiMenu}`;

  // 🔹 Cargar menús
  useEffect(() => {
    fetch(apiUrl)
      .then((res) => res.json())
      .then((data) => setMenus(data))
      .catch((err) => console.error("Error al cargar menús:", err));
  }, []);

  // 🔹 Crear menú
  const crearMenu = async () => {
    try {
      const res = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoMenu),
      });
      if (res.ok) {
        const creado = await res.json();
        setMenus([...menus, creado]);
        setNuevoMenu({});
      }
    } catch (err) {
      console.error("Error al crear menú:", err);
    }
  };

  // 🔹 Eliminar menú
  const eliminarMenu = async (id: number) => {
    await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
    setMenus(menus.filter((m) => m.id_menu !== id));
  };

  // 🔹 Actualizar menú
  const actualizarMenu = async (id: number) => {
    try {
      const res = await fetch(`${apiUrl}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoMenu),
      });
      if (res.ok) {
        const actualizado = await res.json();
        setMenus(menus.map((m) => (m.id_menu === id ? actualizado : m)));
        setNuevoMenu({});
        setEditandoId(null);
      }
    } catch (err) {
      console.error("Error al actualizar menú:", err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Gestión de Menú</h1>

      {/* Tabla */}
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th>ID</th>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Estado</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>ID Categoría</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {menus.map((m) => (
            <tr key={m.id_menu}>
              <td>{m.id_menu}</td>
              <td>{m.nombre}</td>
              <td>{m.descripcion}</td>
              <td>{m.estado}</td>
              <td>{m.precio}</td>
              <td>{m.stock}</td>
              <td>{m.id_categoria_menu}</td>
              <td>
                <button
                  onClick={() => {
                    setEditandoId(m.id_menu);
                    setNuevoMenu(m);
                  }}
                  className="text-blue-600 hover:underline mr-2"
                >
                  Editar
                </button>
                <button
                  onClick={() => eliminarMenu(m.id_menu)}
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
          {editandoId ? "Editar Menú" : "Agregar Menú"}
        </h2>

        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="Nombre"
            value={nuevoMenu.nombre || ""}
            onChange={(e) =>
              setNuevoMenu({ ...nuevoMenu, nombre: e.target.value })
            }
            className="border p-2 w-40"
          />
          <input
            type="text"
            placeholder="Descripción"
            value={nuevoMenu.descripcion || ""}
            onChange={(e) =>
              setNuevoMenu({ ...nuevoMenu, descripcion: e.target.value })
            }
            className="border p-2 w-64"
          />
          <input
            type="text"
            placeholder="Estado"
            value={nuevoMenu.estado || ""}
            onChange={(e) =>
              setNuevoMenu({ ...nuevoMenu, estado: e.target.value })
            }
            className="border p-2 w-32"
          />
          <input
            type="number"
            placeholder="Precio"
            value={nuevoMenu.precio || ""}
            onChange={(e) =>
              setNuevoMenu({ ...nuevoMenu, precio: Number(e.target.value) })
            }
            className="border p-2 w-32"
          />
          <input
            type="number"
            placeholder="Stock"
            value={nuevoMenu.stock || ""}
            onChange={(e) =>
              setNuevoMenu({ ...nuevoMenu, stock: Number(e.target.value) })
            }
            className="border p-2 w-32"
          />
          <input
            type="number"
            placeholder="ID Categoría"
            value={nuevoMenu.id_categoria_menu || ""}
            onChange={(e) =>
              setNuevoMenu({
                ...nuevoMenu,
                id_categoria_menu: Number(e.target.value),
              })
            }
            className="border p-2 w-40"
          />

          {editandoId ? (
            <button
              onClick={() => actualizarMenu(editandoId)}
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Guardar Cambios
            </button>
          ) : (
            <button
              onClick={crearMenu}
              className="bg-green-600 text-white px-4 py-2 rounded"
            >
              Crear Menú
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenuPage;

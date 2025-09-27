import React, { useState } from "react";
import TableRow from "./TableRow";
import { mockDocs } from "../../data/mockDocs";
import Modal from "../ui/Modal";
import ConfirmModal from "../ui/ConfirmModal";
import { useActionStore } from "../../stores/useActionStore";

export default function DataTable({ user }) {
  const [data, setData] = useState(mockDocs);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [viewOpen, setViewOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const pushLog = useActionStore((s) => s.pushActionLog);

  const filtered = data.filter((d) =>
    [d.title, d.owner, d.status]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleView = (row) => {
    setSelected(row);
    setViewOpen(true);
    pushLog({ action: "view", itemId: row.id, summary: `Vio ${row.title}` });
  };

  const handleEdit = (row) => {
    setSelected(row);
    setEditOpen(true);
    pushLog({
      action: "edit_open",
      itemId: row.id,
      summary: `Abrió editor ${row.title}`,
    });
  };

  const handleDelete = (row) => {
    setSelected(row);
    setConfirmOpen(true);
    // registro de la intención
    pushLog({
      action: "delete_intent",
      itemId: row.id,
      summary: `Intento eliminar ${row.title}`,
    });
  };

  const confirmDelete = () => {
    if (!selected) return;
    setData((prev) => prev.filter((d) => d.id !== selected.id));
    pushLog({
      action: "delete",
      itemId: selected.id,
      summary: `Eliminó ${selected.title}`,
    });
    setConfirmOpen(false);
    setSelected(null);
  };

  const saveEdit = (changes) => {
    setData((prev) =>
      prev.map((p) => (p.id === selected.id ? { ...p, ...changes } : p))
    );
    pushLog({
      action: "edit_save",
      itemId: selected.id,
      summary: `Guardó cambios ${selected.title}`,
    });
    setEditOpen(false);
    setSelected(null);
  };

  return (
    <div className="p-4">
      <div className="mb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="flex items-center gap-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar..."
            className="border rounded px-3 py-2"
          />
          <button
            onClick={() => setSearch("")}
            className="px-3 py-2 border rounded"
          >
            Reset
          </button>
        </div>
        <div className="text-sm text-gray-600">
          Usuario: <strong>{user?.id}</strong> — Rol:{" "}
          <strong>{user?.role}</strong>
        </div>
      </div>

      <table className="min-w-full border-collapse">
        <thead>
          <tr className="text-left bg-gray-100">
            <th className="px-4 py-2">Título</th>
            <th className="px-4 py-2">Propietario</th>
            <th className="px-4 py-2">Creado</th>
            <th className="px-4 py-2">Estado</th>
            <th className="px-4 py-2">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td colSpan="5" className="p-4 text-center text-gray-500">
                No hay resultados
              </td>
            </tr>
          ) : (
            filtered.map((item) => (
              <TableRow
                key={item.id}
                item={item}
                user={user}
                onView={handleView}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))
          )}
        </tbody>
      </table>

      {/* Modal Ver */}
      <Modal
        open={viewOpen}
        onClose={() => setViewOpen(false)}
        title="Vista rápida"
      >
        {selected && (
          <div>
            <p>
              <strong>Título: </strong>
              {selected.title}
            </p>
            <p>
              <strong>Propietario: </strong>
              {selected.owner}
            </p>
            <p>
              <strong>Creado: </strong>
              {selected.createdAt}
            </p>
            <p>
              <strong>Estado: </strong>
              {selected.status}
            </p>
          </div>
        )}
      </Modal>

      {/* Modal Edit (simple) */}
      <Modal
        open={editOpen}
        onClose={() => setEditOpen(false)}
        title="Editar documento"
      >
        {selected && (
          <EditForm
            item={selected}
            onSave={saveEdit}
            onCancel={() => setEditOpen(false)}
          />
        )}
      </Modal>

      {/* Confirm Delete */}
      <ConfirmModal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Confirmar eliminación"
        message={`Vas a eliminar "${selected?.title}". Para confirmar escribe 'confirm' y pulsa Eliminar.`}
        onConfirm={confirmDelete}
      />
    </div>
  );
}

/* Componente interno para editar (sencillo) */
function EditForm({ item, onSave, onCancel }) {
  const [title, setTitle] = React.useState(item.title);
  const [owner, setOwner] = React.useState(item.owner);
  const [status, setStatus] = React.useState(item.status);

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-sm">Título</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border rounded p-2 w-full"
        />
      </div>
      <div>
        <label className="block text-sm">Propietario</label>
        <input
          value={owner}
          onChange={(e) => setOwner(e.target.value)}
          className="border rounded p-2 w-full"
        />
      </div>
      <div>
        <label className="block text-sm">Estado</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border rounded p-2 w-full"
        >
          <option value="activo">activo</option>
          <option value="inactivo">inactivo</option>
          <option value="pendiente">pendiente</option>
        </select>
      </div>
      <div className="flex justify-end gap-2">
        <button onClick={onCancel} className="px-4 py-2 border rounded">
          Cancelar
        </button>
        <button
          onClick={() => onSave({ title, owner, status })}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Guardar
        </button>
      </div>
    </div>
  );
}

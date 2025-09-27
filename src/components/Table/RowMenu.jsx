import React, { useState } from "react";
import { canPerform } from "../../utils/permissions";

export default function RowMenu({ user, row, onView, onEdit, onDelete }) {
  const [open, setOpen] = useState(false);

  const actions = [
    { key: "view", label: "Ver", handler: onView },
    { key: "edit", label: "Editar", handler: onEdit },
    { key: "delete", label: "Eliminar", handler: onDelete },
  ];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((s) => !s)}
        className="px-2 py-1 border rounded text-sm"
        aria-label="abrir menú"
      >
        ⋮
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow z-10">
          {actions.map((a) => {
            if (!canPerform(user, a.key)) return null;
            return (
              <button
                key={a.key}
                onClick={() => {
                  setOpen(false);
                  a.handler(row);
                }}
                className="w-full text-left px-3 py-2 hover:bg-gray-50"
              >
                {a.label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

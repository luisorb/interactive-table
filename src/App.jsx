import React from "react";
import DataTable from "./components/Table/DataTable";
import { useActionStore } from "./stores/useActionStore";

export default function App() {
  // Simula usuario: cambia role para probar validaciones
  const user = { id: "user-1", role: "admin" }; // admin / editor / viewer

  const actionsLog = useActionStore((s) => s.actionsLog);
  const resetLog = useActionStore((s) => s.resetLog);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">
        Tabla interactiva con menú (React + Vite + Tailwind)
      </h1>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-white rounded shadow p-4">
          <DataTable user={user} />
        </div>

        <aside className="bg-white rounded shadow p-4">
          <h2 className="font-semibold mb-2">Últimas acciones</h2>
          <div className="space-y-2 max-h-96 overflow-auto text-sm">
            {actionsLog.length === 0 && (
              <div className="text-gray-500">No hay acciones</div>
            )}
            {actionsLog.map((a, i) => (
              <div key={i} className="p-2 border rounded">
                <div className="text-xs text-gray-500">
                  {new Date(a.ts).toLocaleString()}
                </div>
                <div className="font-medium">{a.summary}</div>
                <div className="text-xs text-gray-600">
                  {a.action} • {a.itemId}
                </div>
              </div>
            ))}
          </div>
          <button
            onClick={resetLog}
            className="mt-3 px-3 py-2 border rounded text-sm"
          >
            Reset log
          </button>
        </aside>
      </div>
    </div>
  );
}

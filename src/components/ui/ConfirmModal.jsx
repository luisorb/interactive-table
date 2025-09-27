import React, { useState } from "react";
import Modal from "./Modal";

export default function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title = "Confirmar",
  message,
}) {
  const [confirmedText, setConfirmedText] = useState("");

  const handleConfirm = () => {
    // ejemplo: exigir escribir DELETE o el id; aquí simple botón + texto obligatorio
    if (confirmedText.trim().toLowerCase() === "confirm") {
      onConfirm();
      setConfirmedText("");
    } else {
      alert("Escribe 'confirm' en el campo para confirmar.");
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={title}>
      <p className="mb-4">{message}</p>
      <input
        value={confirmedText}
        onChange={(e) => setConfirmedText(e.target.value)}
        placeholder="Escribe 'confirm' para habilitar"
        className="border rounded p-2 w-full mb-4"
      />
      <div className="flex justify-end gap-2">
        <button className="px-4 py-2 rounded border" onClick={onClose}>
          Cancelar
        </button>
        <button
          className="px-4 py-2 rounded bg-red-600 text-white"
          onClick={handleConfirm}
        >
          Eliminar
        </button>
      </div>
    </Modal>
  );
}

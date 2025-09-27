import React from "react";
import RowMenu from "./RowMenu";

export default function TableRow({ item, user, onView, onEdit, onDelete }) {
  return (
    <tr className="bg-white even:bg-gray-50">
      <td className="px-4 py-2">{item.title}</td>
      <td className="px-4 py-2">{item.owner}</td>
      <td className="px-4 py-2">{item.createdAt}</td>
      <td className="px-4 py-2 capitalize">{item.status}</td>
      <td className="px-4 py-2">
        <RowMenu
          user={user}
          row={item}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      </td>
    </tr>
  );
}

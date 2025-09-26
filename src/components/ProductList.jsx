import { Link } from "react-router-dom";

export default function ProductList({ products, onEdit, onDelete }) {
  return (
    <table className="min-w-full border mt-4">
      <thead>
        <tr>
          <th className="border px-2">ID</th>
          <th className="border px-2">Title</th>
          <th className="border px-2">Price</th>
          <th className="border px-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {products.map((p) => (
          <tr key={p.id}>
            <td className="border px-2">{p.id}</td>
            <td className="border px-2">{p.title}</td>
            <td className="border px-2">${p.price}</td>
            <td className="border px-2">
              <button onClick={() => onEdit(p)} className="mr-2 text-blue-500">Edit</button>
              <button onClick={() => onDelete(p)} className="text-red-500">Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
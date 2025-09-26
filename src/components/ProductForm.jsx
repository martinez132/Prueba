import { useState } from "react";

export default function ProductForm({ initial, onSubmit, loading }) {
  const [form, setForm] = useState(
    initial || { title: "", price: "", description: "", category: "", image: "" }
  );
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title) return setError("Title is required");
    if (Number(form.price) <= 0) return setError("Price must be > 0");
    setError("");
    onSubmit(form);
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col gap-2">
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required className="border p-1" />
      <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} required min="0.01" className="border p-1" />
      <input name="category" placeholder="Category" value={form.category} onChange={handleChange} className="border p-1" />
      <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} className="border p-1" />
      <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange} className="border p-1" />
      {error && <div className="text-red-600">{error}</div>}
      <button disabled={loading} className="bg-blue-500 text-white py-1">{loading ? "Saving..." : "Save"}</button>
    </form>
  );
}
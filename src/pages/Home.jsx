import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../api/products";
import ProductList from "../components/ProductList";
import ConfirmDelete from "../components/ConfirmDelete";
import SearchBar from "../components/SearchBar";
import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [ui, setUI] = useState({ loading: true, error: "", deleting: null, search: "" });
  const navigate = useNavigate();

  useEffect(() => {
    setUI(u => ({ ...u, loading: true, error: "" }));
    getProducts()
      .then(setProducts)
      .catch(e => setUI(u => ({ ...u, error: e.message })))
      .finally(() => setUI(u => ({ ...u, loading: false })));
  }, []);

  const filtered = products.filter(p => p.title.toLowerCase().includes(ui.search.toLowerCase()));

  function handleDelete(product) {
    setUI(u => ({ ...u, deleting: product }));
  }

  function confirmDelete() {
    deleteProduct(ui.deleting.id)
      .then(() => setProducts(products.filter(p => p.id !== ui.deleting.id)))
      .finally(() => setUI(u => ({ ...u, deleting: null })));
  }

  return (
    <div className="p-4">
      <h1 className="text-xl mb-2">Products</h1>
      <SearchBar value={ui.search} onChange={s => setUI(u => ({ ...u, search: s }))} />
      <Link to="/new" className="bg-green-500 text-white px-3 py-1 rounded">Add</Link>
      {ui.loading ? <div>Loading...</div> : null}
      {ui.error && <div className="text-red-600">{ui.error}</div>}
      <ProductList products={filtered} onEdit={p => navigate(`/edit/${p.id}`)} onDelete={handleDelete} />
      {ui.deleting &&
        <ConfirmDelete product={ui.deleting} onConfirm={confirmDelete} onCancel={() => setUI(u => ({ ...u, deleting: null }))} />
      }
    </div>
  );
}
import { useState } from "react";
import { createProduct } from "../api/products";
import ProductForm from "../components/ProductForm";
import { useNavigate } from "react-router-dom";

export default function NewProduct() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleSubmit(product) {
    setLoading(true);
    createProduct(product)
      .then(() => navigate("/"))
      .finally(() => setLoading(false));
  }

  return (
    <div className="p-4">
      <h2 className="text-lg mb-2">New Product</h2>
      <ProductForm onSubmit={handleSubmit} loading={loading} />
    </div>
  );
}
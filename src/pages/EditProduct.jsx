import { useEffect, useState } from "react";
import { getProduct, updateProduct } from "../api/products";
import ProductForm from "../components/ProductForm";
import { useNavigate, useParams } from "react-router-dom";

export default function EditProduct() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    getProduct(id).then(setProduct);
  }, [id]);

  function handleSubmit(data) {
    setLoading(true);
    updateProduct(id, data)
      .then(() => navigate("/"))
      .finally(() => setLoading(false));
  }

  if (!product) return <div>Loading...</div>;

  return (
    <div className="p-4">
      <h2 className="text-lg mb-2">Edit Product</h2>
      <ProductForm initial={product} onSubmit={handleSubmit} loading={loading} />
    </div>
  );
}
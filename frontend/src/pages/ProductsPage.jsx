import { useEffect, useState } from "react";
import api from "../api/axiosconfig";
import ProductForm from "../components/ProductForm";
import ProductTable from "../components/ProductTable";
import ProductById from "../components/ProductById";
import "../styles/pages/ProductsPage.css";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: "", price: "", stock: "" });
  const [editingId, setEditingId] = useState(null);

  const fetchProducts = () => {
    api.get("products/")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      api.put(`products/${editingId}/`, form)
        .then(() => {
          setEditingId(null);
          setForm({ name: "", price: "", stock: "" });
          fetchProducts();
        });
    } else {
      api.post("products/", form)
        .then(() => {
          setForm({ name: "", price: "", stock: "" });
          fetchProducts();
        });
    }
  };

  const handleDelete = (id) => {
    api.delete(`products/${id}/`).then(() => fetchProducts());
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setForm({ name: product.name, price: product.price, stock: product.stock });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Products Page</h2>

      {/* FORM */}
      <ProductForm
        form={form}
        setForm={setForm}
        handleSubmit={handleSubmit}
        editingId={editingId}
      />

      <hr />

      {/* Fetch by ID */}
      <ProductById />

      <hr />

      {/* PRODUCT TABLE */}
      <ProductTable
        products={products}
        handleEdit={handleEdit}
        handleDelete={handleDelete}
      />
    </div>
  );
}

export default ProductsPage;
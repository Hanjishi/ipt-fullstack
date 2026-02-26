import "../styles/components/ProductForm.css";

function ProductForm({ form, setForm, handleSubmit, editingId }) {
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
        required
      />
      <input
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={e => setForm({ ...form, price: e.target.value })}
        required
      />
      <input
        type="number"
        placeholder="Stock"
        value={form.stock}
        onChange={e => setForm({ ...form, stock: e.target.value })}
        required
      />
      <button type="submit">{editingId ? "Update Product" : "Add Product"}</button>
    </form>
  );
}

export default ProductForm;
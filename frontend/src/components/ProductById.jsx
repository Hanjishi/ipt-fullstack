import { useState } from "react";
import api from "../api/axiosconfig";
import "../styles/components/ProductById.css";

function ProductById() {
  const [productId, setProductId] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const fetchProductById = () => {
    if (!productId) return alert("Enter Product ID");

    api.get(`products/${productId}/`)
      .then(res => setSelectedProduct(res.data))
      .catch(err => {
        console.error(err);
        alert("Product not found");
        setSelectedProduct(null);
      });
  };

  return (
    <div className="fetch-section">
      <h3>Get Product by ID</h3>
      <div className="fetch-input">
        <input
          type="number"
          placeholder="Enter Product ID"
          value={productId}
          onChange={e => setProductId(e.target.value)}
        />
        <button onClick={fetchProductById}>Fetch</button>
      </div>

      {selectedProduct && (
        <div className="selected-product">
          <p><strong>ID:</strong> {selectedProduct.id}</p>
          <p><strong>Name:</strong> {selectedProduct.name}</p>
          <p><strong>Price:</strong> ₱{selectedProduct.price}</p>
          <p><strong>Stock:</strong> {selectedProduct.stock}</p>
        </div>
      )}
    </div>
  );
}

export default ProductById;
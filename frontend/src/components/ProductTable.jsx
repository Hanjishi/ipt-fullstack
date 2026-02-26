import "../styles/components/ProductTable.css";

function ProductTable({ products, handleEdit, handleDelete }) {
  return (
    <table border="2" cellPadding="10">
      <thead>
        <tr>
          <th>ID</th> {/* Added ID column */}
          <th>Name</th>
          <th>Price</th>
          <th>Stock</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody border="2" cellPadding="10">
        {products.map(p => (
          <tr key={p.id}>
            <td>{p.id}</td> {/* Display ID */}
            <td>{p.name}</td>
            <td>₱{p.price}</td>
            <td>{p.stock}</td>
            <td>
                <button className="edit" onClick={() => handleEdit(p)}>Edit</button>
                <button className="delete" onClick={() => handleDelete(p.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ProductTable;
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  // Fetch All Products
  const fetchProducts = async () => {
    const res = await api.get("/products");
    setProducts(res.data.products);
  };

  // Delete Product
  const handleDelete = async (id) => {
    await api.delete(`/products/${id}`);
    alert("Product deleted (Mock API)");
    fetchProducts();
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-center mb-4">Product List</h1>
      <Link to="/add">
        <button className="bg-green-500 text-white px-4 py-2 rounded mb-4">
          ➕ Add Product
        </button>
      </Link>

      <div className="grid grid-cols-3 gap-4">
        {products.map((p) => (
          <div key={p.id} className="border p-4 rounded shadow">
            <img
              src={p.thumbnail}
              alt={p.title}
              className="w-full h-40 object-cover mb-2"
            />
            <h2 className="font-semibold">{p.title}</h2>
            <p>${p.price}</p>

            <div className="flex gap-2 mt-2">
              <Link to={`/edit/${p.id}`}>
                <button className="bg-blue-500 text-white px-3 py-1 rounded">
                  Edit
                </button>
              </Link>
              <button
                onClick={() => handleDelete(p.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;

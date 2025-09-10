import React, { useEffect, useState } from "react";
import { getProducts, addProduct, deleteProduct, updateProduct } from "./utils/api";
import AddProductForm from "./components/AddProductForm";
import ProductList from "./components/ProductList";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [products, setProducts] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getProducts().then((data) => {
      let items = data.items || [];

      // Filter by search
      if (search) {
        items = items.filter((p) =>
          p.name.toLowerCase().includes(search.toLowerCase())
        );
      }

      // Sort by price
      items.sort((a, b) =>
        sortOrder === "asc" ? a.price - b.price : b.price - a.price
      );

      setProducts(items);
    });
  }, [refresh, search, sortOrder]);

  const handleAdd = async (productData) => {
    try {
      setLoading(true);
      await addProduct(productData);
      toast.success("Product added successfully!");
      setRefresh(!refresh);
    } catch (err) {
      toast.error("Failed to add product.");
    } finally {
      setLoading(false);
      setIsAdding(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      setLoading(true);
      await deleteProduct(id);
      toast.success("Product deleted successfully!");
      setRefresh(!refresh);
    } catch (err) {
      toast.error("Failed to delete product.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id, productData) => {
    try {
      setLoading(true);
      await updateProduct(id, productData);
      toast.success("Product updated successfully!");
      setRefresh(!refresh);
    } catch (err) {
      toast.error("Failed to update product.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>Product Management App</h1>

      {/* Search and Sort Controls */}
      <div className="controls">
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
          <option value="asc">Sort by Price: Low → High</option>
          <option value="desc">Sort by Price: High → Low</option>
        </select>
        <button onClick={() => setIsAdding(true)}>Add product</button>
      </div>

      {/* Loading indicator */}
      {loading && (
        <div className="loading-overlay">
          <div className="spinner"></div>
        </div>
      )}

      {isAdding && <AddProductForm onAdd={handleAdd} onClose={() => setIsAdding(false)} />}
      <ProductList products={products} onDelete={handleDelete} onUpdate={handleUpdate} />

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default App;

import React from "react";
import ProductCard from "./ProductCard";

function ProductList({ products, onDelete, onUpdate }) {
  return (
    <div className="product-list">
      {products.map((p) => (
        <ProductCard key={p._id} product={p} onDelete={onDelete} onUpdate={onUpdate} />
      ))}
    </div>
  );
}

export default ProductList;

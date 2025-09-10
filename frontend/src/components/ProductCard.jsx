import React, { useState } from "react";
import EditProductForm from "./EditProductForm";

function ProductCard({ product, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="product-card">
      {product.imageUrl && (
        <img src={product.imageUrl} alt={product.name} className="product-img" />
      )}
      <h3>{product.name}</h3>
      <p>₹{product.price}</p>
      <p>{product.category}</p>
      <p>{product.description}</p>

      <div className="actions">
        <button onClick={() => setIsEditing(true)}>Edit</button>
        <button onClick={() => onDelete(product._id)}>Delete</button>
      </div>

      {isEditing && (
        <EditProductForm
          product={product}
          onUpdate={onUpdate}
          onClose={() => setIsEditing(false)}
        />
      )}
    </div>
  );
}

export default ProductCard;

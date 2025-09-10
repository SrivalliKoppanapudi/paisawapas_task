import React, { useState } from "react";

function EditProductForm({ product, onUpdate, onClose }) {
  const [updatedProduct, setUpdatedProduct] = useState({
    name: product.name,
    price: product.price,
    description: product.description,
    category: product.category,
    image: null,
  });
  const [preview, setPreview] = useState(product.imageUrl);

  const handleChange = (e) => {
    setUpdatedProduct({ ...updatedProduct, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    setUpdatedProduct({ ...updatedProduct, image: file });
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(product._id, updatedProduct);
    onClose();
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h3>Edit Product</h3>
        <form onSubmit={handleSubmit} className="form">
          <input
            type="text"
            name="name"
            value={updatedProduct.name}
            onChange={handleChange}
            placeholder="Product Name"
            required
          />
          <input
            type="number"
            name="price"
            value={updatedProduct.price}
            onChange={handleChange}
            placeholder="Price"
            required
          />
          <input
            type="text"
            name="category"
            value={updatedProduct.category}
            onChange={handleChange}
            placeholder="Category"
          />
          <textarea
            name="description"
            value={updatedProduct.description}
            onChange={handleChange}
            placeholder="Description"
          />
          <input type="file" accept="image/*" onChange={handleFileChange} />
          {preview && <img src={preview} alt="Preview" className="preview" />}
          <div className="form-actions">
            <button type="submit">Save Changes</button>
            <button type="button" onClick={onClose} className="cancel">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditProductForm;

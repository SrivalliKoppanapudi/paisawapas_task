const API_URL = "http://localhost:5000/api";

export const getProducts = async () => {
  const res = await fetch(`${API_URL}/products`);
  if (!res.ok) throw new Error("Failed to fetch products");
  return await res.json();
};

export const addProduct = async (productData) => {
  const formData = new FormData();
  Object.keys(productData).forEach((key) => {
    if (productData[key]) {
      formData.append(key, productData[key]);
    }
  });

  const res = await fetch(`${API_URL}/products`, {
    method: "POST",
    body: formData,
  });
console.log("product added")
  if (!res.ok) throw new Error("Failed to add product");
  return await res.json();
};

export const updateProduct = async (id, productData) => {
  const formData = new FormData();
  Object.keys(productData).forEach((key) => {
    if (productData[key]) {
      formData.append(key, productData[key]);
    }
  });

  const res = await fetch(`${API_URL}/products/${id}`, {
    method: "PUT",
    body: formData,
  });

  if (!res.ok) throw new Error("Failed to update product");
  return await res.json();
};

export const deleteProduct = async (id) => {
  const res = await fetch(`${API_URL}/products/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete product");
  return await res.json();
};

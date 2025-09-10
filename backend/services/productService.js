const Product = require('../models/Product');

async function listProducts({ page = 1, limit = 10, sort, category, minPrice, maxPrice, search }) {
  const filter = {};
  if (category) filter.category = category;
  if ((minPrice !== undefined && minPrice !== '') || (maxPrice !== undefined && maxPrice !== '')) {
    filter.price = {};
    if (minPrice !== undefined && minPrice !== '') filter.price.$gte = Number(minPrice);
    if (maxPrice !== undefined && maxPrice !== '') filter.price.$lte = Number(maxPrice);
    if (Object.keys(filter.price).length === 0) delete filter.price;
  }
  if (search) filter.name = { $regex: search, $options: 'i' };

  const skip = (Number(page) - 1) * Number(limit);
  const sortObj = {};
  if (sort === 'price_asc') sortObj.price = 1;
  else if (sort === 'price_desc') sortObj.price = -1;
  else if (sort === 'newest') sortObj.createdAt = -1;

  const [items, total] = await Promise.all([
    Product.find(filter).sort(sortObj).skip(skip).limit(Number(limit)),
    Product.countDocuments(filter)
  ]);

  return { items, total, page: Number(page), limit: Number(limit) };
}

async function createProduct(data) {
  const p = new Product(data);
  return p.save();
}

async function updateProduct(id, data) {
  return Product.findByIdAndUpdate(id, data, { new: true });
}

async function deleteProduct(id) {
  return Product.findByIdAndDelete(id);
}

async function getProductById(id) {
  return Product.findById(id);
}

module.exports = { listProducts, createProduct, updateProduct, deleteProduct, getProductById };

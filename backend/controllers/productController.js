const productService = require('../services/productService');
const { uploadToCloudinary } = require('../middleware/upload');
// GET /api/products
exports.getProducts = async (req, res) => {
  const { page, limit, sort, category, minPrice, maxPrice, search } = req.query;
  const data = await productService.listProducts({ page, limit, sort, category, minPrice, maxPrice, search });
  res.json(data);
};

// GET /api/products/:id
exports.getProduct = async (req, res) => {
  const product = await productService.getProductById(req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
};

// POST /api/products
exports.createProduct = async (req, res) => {
  const { name, price, description, category } = req.body;

  if (!name || price === undefined) {
    return res.status(400).json({ error: 'Name and price are required' });
  }

  try {
    let imageUrl = '';

    if (req.file) {
      // Upload to Cloudinary if a file was provided
      imageUrl = await uploadToCloudinary(req.file.path);
    } else if (req.body.imageUrl) {
      // Allow direct URL if provided in request body
      imageUrl = req.body.imageUrl;
    }

    const created = await productService.createProduct({
      name,
      price: Number(price),
      description: description || '',
      category: category || 'General',
      imageUrl
    });
console.log("product added")
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT /api/products/:id
exports.updateProduct = async (req, res) => {
  const { name, price, description, category } = req.body;
  const updateData = {};
  console.log(req.file)

  if (name !== undefined) updateData.name = name;
  if (price !== undefined) updateData.price = Number(price);
  if (description !== undefined) updateData.description = description;
  if (category !== undefined) updateData.category = category;

  try {
    if (req.file) {
      // Upload local file to Cloudinary
      const imageUrl = await uploadToCloudinary(req.file.path);
      console.log(imageUrl)
      updateData.imageUrl = imageUrl;
    } else if (req.body.imageUrl) {
      // Allow updating with a direct URL
      updateData.imageUrl = req.body.imageUrl;
    }
    console.log(updateData)

    const updated = await productService.updateProduct(req.params.id, updateData);

    if (!updated) {
      return res.status(404).json({ error: 'Product not found' });
    }
console.log("prod updated")
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /api/products/:id
exports.deleteProduct = async (req, res) => {
  const deleted = await productService.deleteProduct(req.params.id);
  if (!deleted) return res.status(404).json({ error: 'Product not found' });
  res.json({ message: 'Product deleted' });
};

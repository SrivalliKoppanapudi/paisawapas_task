const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  price: { type: Number, required: true },
  description: { type: String, default: '' },
  category: { type: String, default: 'General' },
  imageUrl: { type: String, default: '' } // will store Cloudinary URL
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);

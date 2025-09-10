const mongoose = require('mongoose');
require('dotenv').config();

const Product = require('./models/Product');

// connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB connected for seeding'))
.catch(err => {
  console.error('❌ MongoDB connection error:', err);
  process.exit(1);
});

const sampleProducts = [{
    name: 'Acoustic Guitar',
    price: 350,
    description: '6-string acoustic guitar for beginners and pros.',
    category: 'Musical Instruments',
    imageUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Kindle Paperwhite',
    price: 139,
    description: 'Read your favorite books anytime, anywhere.',
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1544936421-927a0641c3a3?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Bluetooth Headphones',
    price: 99,
    description: 'Wireless headphones with noise cancellation.',
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1518443891234-34a0badb29d4?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Smartwatch',
    price: 199,
    description: 'Track fitness, calls, and notifications on your wrist.',
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1524678714210-9917a6c619c8?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Backpack',
    price: 75,
    description: 'Durable backpack with multiple compartments.',
    category: 'Fashion',
    imageUrl: 'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Yoga Mat',
    price: 40,
    description: 'Non-slip yoga mat for daily workouts and meditation.',
    category: 'Sports & Fitness',
    imageUrl: 'https://images.unsplash.com/photo-1615634260167-3a74c6c0de2e?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Cookware Set',
    price: 180,
    description: 'Non-stick pots and pans set for your kitchen.',
    category: 'Home & Kitchen',
    imageUrl: 'https://images.unsplash.com/photo-1617196039897-0c72f2cc68a2?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Novel - The Great Gatsby',
    price: 15,
    description: 'Classic novel by F. Scott Fitzgerald.',
    category: 'Books',
    imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Sunglasses',
    price: 60,
    description: 'Stylish UV-protected sunglasses.',
    category: 'Fashion',
    imageUrl: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&auto=format&fit=crop&q=80'
  },
  {
    name: 'Running Treadmill',
    price: 750,
    description: 'Foldable treadmill for home workouts.',
    category: 'Sports & Fitness',
    imageUrl: 'https://images.unsplash.com/photo-1596357395217-80de121f7a62?w=600&auto=format&fit=crop&q=80'
  }
];


async function seedProducts() {
  try {
    // clear old products
    await Product.deleteMany({});
    console.log('🗑️ Old products removed');

    // insert sample
    await Product.insertMany(sampleProducts);
    console.log('✅ Sample products inserted');

    mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error seeding products:', error);
    process.exit(1);
  }
}

seedProducts();

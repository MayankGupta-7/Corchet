const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const products = [
  // Fruit Keychains (using /products/keychains.jpeg)
  {
    title: "Zesty Kiwi Keychain",
    description: "Realistic hand-stitched kiwi slice.",
    price: 12,
    priceLabel: "$12.00",
    image: "/products/keychains.jpeg",
    category: "Accessories"
  },
  {
    title: "Green Apple Keychain",
    description: "Crisp green apple slice with intricate stitching.",
    price: 12,
    priceLabel: "$12.00",
    image: "/products/keychains.jpeg",
    category: "Accessories"
  },
  {
    title: "Red Apple Keychain",
    description: "Sweet red apple slice, perfectly handcrafted.",
    price: 12,
    priceLabel: "$12.00",
    image: "/products/keychains.jpeg",
    category: "Accessories"
  },
  {
    title: "Fresh Watermelon Keychain",
    description: "A juicy slice of summer for your keys.",
    price: 12,
    priceLabel: "$12.00",
    image: "/products/keychains.jpeg",
    badge: "Best Seller",
    category: "Accessories"
  },
  {
    title: "Lemon Slice Keychain",
    description: "Bright yellow lemon slice to cheer up your day.",
    price: 10,
    priceLabel: "$10.00",
    image: "/products/keychains.jpeg",
    category: "Accessories"
  },
  {
    title: "Lime Keychain",
    description: "Zesty lime slice, perfect for bag charms.",
    price: 10,
    priceLabel: "$10.00",
    image: "/products/keychains.jpeg",
    category: "Accessories"
  },
  {
    title: "Guava Keychain",
    description: "Exotic guava slice with realistic pink center.",
    price: 15,
    priceLabel: "$15.00",
    image: "/products/keychains.jpeg",
    category: "Accessories"
  },
  {
    title: "Dragon Fruit Keychain",
    description: "Stunning dragon fruit slice with black seed details.",
    price: 15,
    priceLabel: "$15.00",
    image: "/products/keychains.jpeg",
    category: "Accessories"
  },
  {
    title: "Orange Keychain",
    description: "Vibrant orange slice, a classic crochet favorite.",
    price: 10,
    priceLabel: "$10.00",
    image: "/products/keychains.jpeg",
    category: "Accessories"
  },
  {
    title: "Cherry Keychain",
    description: "Double cherry charm with green stem.",
    price: 12,
    priceLabel: "$12.00",
    image: "/products/keychains.jpeg",
    category: "Accessories"
  },

  // Flower Keychains (using generated images)
  {
    title: "Sunflower Keychain",
    description: "Bright and sunny hand-crocheted sunflower.",
    price: 18,
    priceLabel: "$18.00",
    image: "/products/sunflower.png",
    badge: "New",
    category: "Accessories"
  },
  {
    title: "Tulip Trio Keychain",
    description: "A bunch of colorful spring tulips.",
    price: 20,
    priceLabel: "$20.00",
    image: "/products/tulip.png",
    category: "Accessories"
  },
  {
    title: "Classic Daisy Keychain",
    description: "Simple and elegant white daisy flower.",
    price: 15,
    priceLabel: "$15.00",
    image: "/products/daisy.png",
    category: "Accessories"
  },
  {
    title: "Mini Flower Bouquet",
    description: "A tiny, colorful bouquet to carry everywhere.",
    price: 25,
    priceLabel: "$25.00",
    image: "/products/bouquet.png",
    badge: "Artisan Choice",
    category: "Accessories"
  },

  // Other Accessories
  {
    title: "Artisan Phone Case",
    description: "Soft protection for your device.",
    price: 25,
    priceLabel: "$25.00",
    image: "/products/phonecase.webp",
    category: "Accessories"
  }
];

async function seedDB() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/rainbow-crochet');
    console.log('Connected to MongoDB for seeding...');
    
    await Product.deleteMany({});
    console.log('Cleared existing products');
    
    await Product.insertMany(products);
    console.log('Seeded products successfully');
    
    mongoose.connection.close();
    console.log('Connection closed');
  } catch (err) {
    console.error('Error seeding database:', err);
  }
}

seedDB();

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

// Enable CORS for all routes
// This allows your React frontend (running on a different port)
// to make requests to this backend server.
app.use(cors());

// A mock database of products
const products = [
  {
    id: 1,
    name: 'Classic Trench Coat',
    category: 'Outerwear',
    price: 189.99,
    image: 'https://placehold.co/400x400/d1d5db/374151?text=Coat'
  },
  {
    id: 2,
    name: 'Silk Blend Blouse',
    category: 'Tops',
    price: 79.50,
    image: 'https://placehold.co/400x400/e5e7eb/374151?text=Blouse'
  },
  {
    id: 3,
    name: 'High-Waisted Trousers',
    category: 'Bottoms',
    price: 99.00,
    image: 'https://placehold.co/400x400/d1d5db/374151?text=Trousers'
  },
  {
    id: 4,
    name: 'Leather Crossbody Bag',
    category: 'Accessories',
    price: 129.99,
    image: 'https://placehold.co/400x400/e5e7eb/374151?text=Bag'
  },
  {
    id: 5,
    name: 'Cashmere Scarf',
    category: 'Accessories',
    price: 65.00,
    image: 'https://placehold.co/400x400/e5e7eb/374151?text=Scarf'
  },
  {
    id: 6,
    name: 'Minimalist Sneakers',
    category: 'Footwear',
    price: 110.00,
    image: 'https://placehold.co/400x400/d1d5db/374151?text=Sneakers'
  },
  {
    id: 7,
    name: 'Wool Beanie',
    category: 'Accessories',
    price: 35.50,
    image: 'https://placehold.co/400x400/e5e7eb/374151?text=Beanie'
  },
  {
    id: 8,
    name: 'Denim Jacket',
    category: 'Outerwear',
    price: 115.00,
    image: 'https://placehold.co/400x400/d1d5db/374151?text=Jacket'
  },
];

// API endpoint to get all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

app.listen(PORT, () => {
  console.log(`✨ Server is running on http://localhost:${PORT}`);
});

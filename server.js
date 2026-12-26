const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// In-memory storage
let products = [
  { id: 1, name: 'Mountain Bike Helmet', price: 89.99, stock: 15 },
  { id: 2, name: 'Bike Lock', price: 29.99, stock: 8 },
  { id: 3, name: 'LED Lights', price: 19.99, stock: 2 }
];

let sales = [];

// GET all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// ADD new product
app.post('/api/products', (req, res) => {
  const newProduct = {
    id: products.length + 1,
    name: req.body.name,
    price: req.body.price,
    stock: req.body.stock
  };
  products.push(newProduct);
  res.json(newProduct);
});

// UPDATE product stock
app.put('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (product) {
    product.stock = req.body.stock;
    res.json(product);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

// RECORD a sale
app.post('/api/sales', (req, res) => {
  const sale = {
    productId: req.body.productId,
    quantity: req.body.quantity,
    date: new Date()
  };
  sales.push(sale);
  
  // Update stock
  const product = products.find(p => p.id === req.body.productId);
  if (product) {
    product.stock -= req.body.quantity;
  }
  
  res.json(sale);
});

// GET sales data
app.get('/api/sales', (req, res) => {
  res.json(sales);
});

// Serve index.html for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

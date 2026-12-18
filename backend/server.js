const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const products = [
  { id: 1, name: 'Wireless Headphones', price: 59.99, description: 'Bluetooth over-ear headphones', inStock: true },
  { id: 2, name: 'Smart Watch', price: 129.99, description: 'Fitness tracking smart watch', inStock: true },
  { id: 3, name: 'Laptop Backpack', price: 39.99, description: 'Water-resistant 15" laptop backpack', inStock: false },
];

app.get("/products", (_req, res) => {
  res.json(products);
});

app.post('/orders', (req, res, next) => {
  try {
    const { items } = req.body || {};
    if (!Array.isArray(items) || items.length === 0) {
      const err = new Error('Order must include a non-empty "items" array');
      err.status = 400;
      throw err;
    }

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      orderId: Date.now(),
      items,
    });
  } catch (err) {
    next(err);
  }
});

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} not found` });
});

// Global error handler (also catches malformed JSON bodies)
app.use((err, _req, res, _next) => {
  const status = err.status || err.statusCode || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({
    success: false,
    message: status >= 500 ? 'Internal server error' : err.message,
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;

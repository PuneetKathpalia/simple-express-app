const express = require("express");
const app = express();
app.use(express.json());

const products = [
  { id: 1, name: "Bottle", price: 250 },
  { id: 2, name: "Bag", price: 500 }
];

app.get("/products", (req, res) => {
  res.json(products);
});

app.post("/cart", (req, res) => {
  const { id, quantity } = req.body;
  const product = products.find(p => p.id === id);
  if (!product) return res.status(404).json({ error: "Product not found" });

  const total = product.price * quantity;
  res.json({ total });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));

const express = require("express");
const fs = require("fs");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

/* ✅ STATIC FILES */
app.use(express.static("public"));

/* ✅ HOME ROUTE (FIX "CANNOT GET /") */
app.get("/", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

/* =========================
   DATA
========================= */
let products = require("./products.json");

/* =========================
   SAVE DATA
========================= */
const saveData = () => {
  fs.writeFileSync(
    "./products.json",
    JSON.stringify(products, null, 2)
  );
};

/* =========================
   GET ALL
========================= */
app.get("/products", (req, res) => {
  res.json(products);
});

/* =========================
   GET BY ID
========================= */
app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const item = products.find(p => p.id === id);

  if (!item) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(item);
});

/* =========================
   ADD PRODUCT
========================= */
app.post("/products", (req, res) => {
  const { name, category, price, stock } = req.body;

  if (!name || !category) {
    return res.status(400).json({ message: "Invalid input" });
  }

  const newProduct = {
    id: Date.now(),
    name,
    category,
    price,
    stock
  };

  products.push(newProduct);
  saveData();

  res.status(201).json(newProduct);
});

/* =========================
   UPDATE PRODUCT
========================= */
app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const product = products.find(p => p.id === id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  Object.assign(product, req.body);
  saveData();

  res.json(product);
});

/* =========================
   DELETE PRODUCT (FIXED)
========================= */
app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);

  const exists = products.find(p => p.id === id);

  if (!exists) {
    return res.status(404).json({ message: "Product not found" });
  }

  products = products.filter(p => p.id !== id);
  saveData();

  res.json({ message: "Deleted successfully", id });
});

/* =========================
   SEARCH
========================= */
app.get("/products/search", (req, res) => {
  const { name } = req.query;

  const result = products.filter(p =>
    p.name.toLowerCase().includes(name.toLowerCase())
  );

  res.json(result);
});

/* =========================
   CATEGORY
========================= */
app.get("/products/category/:category", (req, res) => {
  const result = products.filter(
    p => p.category === req.params.category
  );

  res.json(result);
});

/* =========================
   LOW STOCK
========================= */
app.get("/products/low-stock", (req, res) => {
  const result = products.filter(p => p.stock < 5);
  res.json(result);
});

/* =========================
   RANDOM
========================= */
app.get("/products/random", (req, res) => {
  const random =
    products[Math.floor(Math.random() * products.length)];
  res.json(random);
});

/* =========================
   STATS
========================= */
app.get("/products/stats", (req, res) => {
  const total = products.length;

  const totalValue = products.reduce(
    (sum, p) => sum + p.price * p.stock,
    0
  );

  res.json({
    totalProducts: total,
    totalInventoryValue: totalValue
  });
});

/* =========================
   START SERVER
========================= */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
const express = require("express");
const path = require("path");
const data = require("../node-lab1/inventory.json");
const { checkId, checknewitem, checkPatchItem, checkRestock, checkDestock } = require("./middleware/middleware.js");
const { getProductDetails, addProduct, deleteProduct, updateProduct, restockProduct, destockProduct, readInventory } = require("./controllers/product.js");

const app = express();
app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  const products = readInventory();
  res.render("index", { products });
});

app.get("/products", (req, res) => {
  try {
    res.status(200).json(data);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "failed to read inventory file" });
        
  }
});

app.get("/products/:id", checkId, (req, res) => {
  const item = getProductDetails(req.params.id);
  res.send(item);
});

app.post("/products", checknewitem, (req, res) => {
  const created = addProduct(req.body);
  res.status(201).json(created);
});

app.patch("/products/:id", checkId, checkPatchItem, (req, res) => {
  const updated = updateProduct(req.params.id, req.body);
  res.status(200).json(updated);
});

app.patch("/products/:id/restock", checkId, checkRestock, (req, res) => {
  const updated = restockProduct(req.params.id, req.body.quantity);
  res.status(200).json(updated);
});

app.patch("/products/:id/destock", checkId, checkDestock, (req, res) => {
  const updated = destockProduct(req.params.id, req.body.quantity);
  res.status(200).json(updated);
});

app.delete("/products/:id", checkId, (req, res) => {
  const deleted = deleteProduct(req.params.id);
  res.status(200).json(deleted);
});

app.listen(5005, () => {
  console.log("server is up and running on port 5005");
});
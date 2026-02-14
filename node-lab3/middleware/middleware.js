const { getProductDetails } = require("../controllers/product.js");

function checkId(req, res, next) {
  const item = getProductDetails(req.params.id);
  if (!item) {
    return res.status(404).json({ message: "Product not found" });
  }
  next();
}

function checknewitem(req, res, next) {
  let { name, quantity, category } = req.body;
  if (name == null || quantity == null ) {
    return res.status(400).json({
      message: "missing required fields: name or quantity",
    });

  }
  if (category == null) {
    category = "General";
    req.body.category = category;
  }
  if (typeof name !== "string" || typeof quantity !== "number" || typeof category !== "string") {
    return res.status(400).json({
      message: "Invalid types: name and category must be strings, quantity must be a number",
    });
  }
  next();
}

function checkPatchItem(req, res, next) {
  const { name, quantity, category } = req.body;
  if (name == null && quantity == null && category == null) {
    return res.status(400).json({
      message: "must provide at least one field to update: name, quantity, or category",
    });
  }
  if (name != null && typeof name !== "string") {
    return res.status(400).json({ message: "name must be a string" });
  }
  if (quantity != null && typeof quantity !== "number") {
    return res.status(400).json({ message: "quantity must be a number" });
  }
  if (category != null && typeof category !== "string") {
    return res.status(400).json({ message: "category must be a string" });
  }
  next();
}

function checkRestock(req, res, next) {
  const { quantity } = req.body;
  if (quantity == null) {
    return res.status(400).json({ message: "quantity is required" });
  }
  if (typeof quantity !== "number" || quantity <= 0) {
    return res.status(400).json({ message: "quantity must be a positive number" });
  }
  next();
}

function checkDestock(req, res, next) {
  const { quantity } = req.body;
  if (quantity == null) {
    return res.status(400).json({ message: "quantity is required" });
  }
  if (typeof quantity !== "number" || quantity <= 0) {
    return res.status(400).json({ message: "quantity must be a positive number" });
  }
  const product = getProductDetails(req.params.id);
  if (quantity > product.quantity) {
    return res.status(400).json({
      message: `cannot destock ${quantity}, only ${product.quantity} in stock`,
    });
  }
  next();
}

module.exports = { checkId, checknewitem, checkPatchItem, checkRestock, checkDestock };

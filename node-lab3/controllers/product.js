const fs = require("fs");
const path=require("path");

const inventorypath= path.join(__dirname,"../../node-lab1/inventory.json");
function readInventory() {
  return JSON.parse(fs.readFileSync(inventorypath, "utf-8"));
}
function writeInventory(inv) {
  fs.writeFileSync(inventorypath, JSON.stringify(inv, null, 2));
}


function getProductDetails (productId)
{
  const id =Number(productId);
  const inventory = readInventory();
  return  inventory.find(item =>  item.id=== id);
}

function addProduct(req)
{
  const { name, quantity, category } = req;
  const newItem = { name, quantity, category };
  const inventory= readInventory();
  const nextId= inventory.length === 0 ? 1 : inventory[inventory.length - 1].id +1; 
  newItem.id=nextId;
  const updated = inventory.concat(newItem);
  writeInventory(updated);
  return newItem;
}

function deleteProduct(productId) {
  const id = Number(productId);
  const inventory = readInventory();
  const deleted = inventory.find((item) => item.id === id);
  if (!deleted) return null;
  const updated = inventory.filter((item) => item.id !== id);
  writeInventory(updated);
  return deleted;
}

function updateProduct(productId, body) {
  const id = Number(productId);
  const inventory = readInventory();
  const product = inventory.find((item) => item.id === id);
  if (body.name != null) product.name = body.name;
  if (body.quantity != null) product.quantity = body.quantity;
  if (body.category != null) product.category = body.category;
  writeInventory(inventory);
  return product;
}

function restockProduct(productId, quantity) {
  const id = Number(productId);
  const inventory = readInventory();
  const product = inventory.find((item) => item.id === id);
  product.quantity += quantity;
  writeInventory(inventory);
  return product;
}

function destockProduct(productId, quantity) {
  const id = Number(productId);
  const inventory = readInventory();
  const product = inventory.find((item) => item.id === id);
  product.quantity -= quantity;
  writeInventory(inventory);
  return product;
}

module.exports = { getProductDetails, addProduct, deleteProduct, updateProduct, restockProduct, destockProduct, readInventory };
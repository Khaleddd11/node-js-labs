const fs = require("fs");
const path = require("path");

const inventoryPath = path.join(__dirname, "inventory.json");

if (!fs.existsSync(inventoryPath)) {
  fs.writeFileSync(inventoryPath, "[]");
}

const inventory = JSON.parse(fs.readFileSync(inventoryPath, "utf-8"));

const [, , command] = process.argv;

if (command === "add") {
  const value = process.argv[3];
  if (!value || value.trim() === "") {
  console.log("item name cannot be empty.");
  return;
}
  const nextId =
    inventory.length === 0 ? 1 : inventory[inventory.length - 1].id + 1;
  const item = { name: value, quantity: 1, category: "General", id: nextId };
  const newItems = inventory.concat(item);

  fs.writeFileSync(inventoryPath, JSON.stringify(newItems));
}

if (command === "destock") {
  const id = Number(process.argv[3]);
  const quantity = Number(process.argv[4]);

  if (isNaN(id) || isNaN(quantity)) {
    console.log("Error: Please enter a valid ID and Quantity number.");
    return;
  }

  const item = inventory.find((i) => i.id === id);
  if (!item) {
    console.log(`Error: Item with ID ${id} not found.`);
    return;
  }


  if (item.quantity < quantity) {
    console.log('Error: not enough stock to destock.');
    return;
  }

  item.quantity -= quantity;

  fs.writeFileSync(inventoryPath, JSON.stringify(inventory));
  
}

if (command === "restock") {
  const id = Number(process.argv[3]);
  const quantity = Number(process.argv[4]);

  if (isNaN(id) || isNaN(quantity)) {
    return console.log("error, please provide a valid ID and quantity.");
  }

  const item = inventory.find((i) => i.id === id);

  if (!item) {
    return console.log("item not found.");
  }

  item.quantity += quantity;
  fs.writeFileSync(inventoryPath, JSON.stringify(inventory));

}


if (command === "edit") {
  const id = Number(process.argv[3]);
  const value = process.argv[4];

  if (isNaN(id) || !value) {
    return console.log("Error: Please provide a valid ID and new name.");
  }

  const item = inventory.find((i) => i.id === id);

  if (!item) {
    return console.log("Error: Item not found.");
  }

  item.name = value;
  fs.writeFileSync(inventoryPath, JSON.stringify(inventory));
}

if (command === "delete") {
  const id = Number(process.argv[3]);

  if (isNaN(id)) {
      return console.log("Error: Please provide a valid ID.");
  }

  const newInventory = inventory.filter((item) => item.id !== id);

  if (inventory.length === newInventory.length) {
    return console.log("item not found.");
  }

  fs.writeFileSync(inventoryPath, JSON.stringify(newInventory));
}

if (command === "list") {
  if (inventory.length === 0) {
    return console.log("inventory is empty.");
  }

  inventory.map((item) => {
    const status =
      item.quantity > 2
        ? "available"
        : item.quantity > 0
        ? "low stock"
        : "out of stock";

    console.log(
      `name: ${item.name} | category: ${item.category} | qty: ${item.quantity} | status: ${status}`
    );
  });
}

if (command === "summary") {
  const stats = inventory.reduce(
    (acc, item) => {
      acc.totalQuantity += item.quantity;

      if (item.quantity > 2) {
        acc.availableCount++;
      } else if (item.quantity > 0) {
        acc.lowStockCount++;
      } else {
        acc.outOfStockCount++;
      }

      return acc;
    },
    { totalQuantity: 0, availableCount: 0, lowStockCount: 0, outOfStockCount: 0 }
  );

  console.log("inventory summary");
  console.log("total items:      " + inventory.length);
  console.log("total quantity:   " + stats.totalQuantity);
  console.log("available:        " + stats.availableCount);
  console.log("low stock:        " + stats.lowStockCount);
  console.log("out of stock:     " + stats.outOfStockCount);
}

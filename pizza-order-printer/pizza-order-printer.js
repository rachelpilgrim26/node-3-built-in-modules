/* -------------------------
🍕 Pizza Order Printer 
----------------------------
Make a Node.js app that prints pizza orders to the console.

Check the README.md file for instructions.
------------------------- */

import fs from "fs/promises";

const userInput = process.argv[2];
const orderNumber = process.argv[3];

async function getPizzaOrders() {
  const data = await fs.readFile("./data.json", "utf8");

  const parsedData = JSON.parse(data);

  if (userInput === "getAllOrders") {
    for (let order of parsedData) {
      console.log(order);
    }
  } else if (userInput === "getOneOrder") {
    const orderIndex = Number(orderNumber);
    const selectedOrder = parsedData[orderIndex];

    selectedOrder
      ? console.log(selectedOrder)
      : console.log("Order not found. Please enter a valid order number.");
  }
}

getPizzaOrders();

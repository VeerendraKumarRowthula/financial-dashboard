require("dotenv").config();
const mongoose = require("mongoose");
const Transaction = require("./models/Transaction");
const connectDB = require("./config/db");

const seedData = [
  { date: new Date("2025-09-01"), description: "Salary", amount: 5000 },
  { date: new Date("2025-09-05"), description: "Groceries", amount: -200 },
  { date: new Date("2025-09-10"), description: "Stock Investment", amount: -1000 },
  { date: new Date("2025-09-15"), description: "Freelance Project", amount: 1500 },
];

const seedDB = async () => {
  await connectDB();
  await Transaction.deleteMany(); // clear old records
  await Transaction.insertMany(seedData);
  console.log("✅ Sample transactions inserted!");
  mongoose.connection.close();
};

seedDB();

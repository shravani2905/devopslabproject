import express from "express";
import dotenv from "dotenv";
import itemRoutes from "./routes/itemRoutes.js";

dotenv.config();
const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/items", itemRoutes);

const PORT = process.env.PORT || 5000;

// Root route
app.get("/", (req, res) => {
  res.send("🚀 Firebase CRUD Backend is Running Successfully!");
});

app.listen(PORT, () => {
  console.log(`🚀 Firebase CRUD Backend is Running on port ${PORT}!`);
});

import express from "express";
import cors from "cors";
import { logger } from "./middleware/logger.js";
import { authenticateToken } from "./middleware/auth.js";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Apply logger middleware globally
app.use(logger);

// Public route
app.get("/public", (req, res) => {
  res.status(200).send("This is a public route. No authentication required.");
});

// Protected route
app.get("/protected", authenticateToken, (req, res) => {
  res.status(200).send("You have accessed a protected route with a valid Bearer token!");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

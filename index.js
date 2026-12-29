import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import authRoutes from "./routes/authRoutes.js";
import jobRoutes from "./routes/jobRoutes.js";

dotenv.config({ path: ".env.local", quiet: true });

const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:8000";
const { MONGODB_URI } = process.env;

const app = express();

app.use(cors({ origin: CLIENT_URL }));
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);


app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

if (MONGODB_URI) {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
} else {
  console.warn("MONGODB_URI is not set in .env.local, starting without a database");
}

app.listen(PORT, (error) => {
  if (error) {
    console.error("Server failed to start:", error.message);
    process.exit(1);
  }
  console.log(`Server running on http://localhost:${PORT}`);
});

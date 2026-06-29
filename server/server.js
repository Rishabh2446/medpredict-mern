import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import path from "path";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";

dotenv.config();
console.log("MONGODB_URI:", process.env.MONGODB_URI);

connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/uploads", express.static("uploads"));
app.use("/api/user", userRoutes);
app.use("/api/report", reportRoutes);

app.get("/", (req, res) => {
    res.send("🚀 MedPredict Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
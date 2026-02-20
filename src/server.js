
import express from "express";
import "dotenv/config"
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";
// import assetRoutes from "./routes/assestRoute.js"

// console.log("EMAIL_USER:", process.env.EMAIL_USER);
// console.log("EMAIL_PASS:", process.env.EMAIL_PASS);


connectDB();

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: "https://creators-connect-frontend.vercel.app",
  secure: true,
  credentials: true
}));

app.use("/api/auth", authRoutes);

// Root route for browser check
app.get("/", (req, res) => {
  res.send("API Running");
});

// app.use("/api/assets", assetRoutes);

app.listen(process.env.PORT, () => {
  console.log("Server running on port", process.env.PORT);
});
import express from "express";
import { config } from "dotenv";

import movieRoutes from "./routes/movieRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import watchListRoutes from "./routes/watchListRoutes.js";

import { connectDb, disConnectDb } from "./config/db.js";

config();
connectDb();

const app = express();

// body parsing middlewares

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = 5001;

app.use("/auth", authRoutes);
app.use("/movies", movieRoutes);
app.use("/watchList", watchListRoutes);

app.listen(PORT, () => {
  console.log(`Running on port ${PORT}`);
});

process.on("unhandledRejection", async (err) => {
  console.error("Unhandled rejection ", err);
  server.close(async () => {
    await disConnectDb();
    process.exit(1);
  });
});

process.on("uncaughtException", async (err) => {
  console.error("Unhandled exception ", err);
  await disConnectDb();
  process.exit(1);
});

process.on("SIGTERM", async (err) => {
  console.error("SIGTERM received shutting down gracefully", err);
  server.close(async () => {
    await disConnectDb();
    process.exit(1);
  });
});

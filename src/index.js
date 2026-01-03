import express from "express";
import dotenv from "dotenv/config";
import dbConnect from "./config/db-connect.js";
import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";

await dbConnect();

const app = express();

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server is running ar port ${PORT}`);
});

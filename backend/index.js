import express from "express";
import userRouter from "./routes/user.route.js";
import dotenv from "dotenv";
import { connectDb } from "./config/connectDb.js";
const app = express();
dotenv.config({});
connectDb()
app.use(express.json());
app.use("/api/v1", userRouter);
app.listen(3000, () => console.log(`Server running on port 3000`));

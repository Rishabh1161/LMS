import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/connectDB.ts";
import cookieParser from "cookie-parser";
import authRouter from "./routes/authRoutes.ts";
dotenv.config();

const port = process.env.PORT;
const app = express();
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRouter);

app.get("/", (req, res) => {
  res.send("Backend Under Progress");
});

app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
  connectDB();
});

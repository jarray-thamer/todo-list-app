import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import todoListRouter from "./routes/todoListRoutes.js";
import { connectDB } from "./utils/connectDB.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/todo-lists", todoListRouter);

connectDB().then(() => {
  app.listen(process.env.PORT, () =>
    console.log(
      "Server Open & Connected To Database on PORT: ",
      process.env.PORT,
    ),
  );
});

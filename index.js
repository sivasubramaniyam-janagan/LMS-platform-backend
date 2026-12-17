import express from "express";
import 'dotenv/config';
import mongoose from "mongoose";
import StudentRouter from "./routers/studentRouter.js";
import AuthRouter from "./routers/authRouter.js";
import cors from "cors";


mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((error) => {
    console.log("MongoDB connection failed:", error);
  });

let app = express();
app.use(cors());
app.use(express.json());


app.use("/auth",AuthRouter)
app.use("/students", StudentRouter);

app.get("/", (req, res) => {
  res.send("Hello World!");
});



app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
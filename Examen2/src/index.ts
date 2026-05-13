import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import todoRouter from "./todo.routes";

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/todoDB")
.then(() => console.log("conectado a db"))
.catch((error) => {
    console.error(error);
});

app.use("/task", todoRouter);

app.listen(3000, () => {
    console.log("http://localhost:3000/");
});
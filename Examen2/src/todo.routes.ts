import { Router } from "express";
import { crearTarea, LeerTarea } from "./Todo.Controller";

const todoRouter = Router();

todoRouter.post("/", crearTarea);

todoRouter.get("/", LeerTarea);

export default todoRouter;
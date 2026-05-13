import { Request, Response } from "express";
import todoModel from "./ToDo.model.ts";

export async function crearTarea(req: Request, res: Response){

    try{

        const { descripcion } = req.body;

        const nuevaTarea = new todoModel({
            descripcion
        });

        const tareaGuardada = await nuevaTarea.save();

        res.status(201).json(tareaGuardada);

    }catch(error){

        console.error(error);

        res.status(500).json({
            message:"Error al crear tarea"
        });
    }
}

export async function LeerTarea(req: Request, res: Response){

    try{

        const tareas = await todoModel.find();

        res.json(tareas);

    }catch(error){

        console.error(error);

        res.status(500).json({
            message:"Error al obtener tareas"
        });
    }
}
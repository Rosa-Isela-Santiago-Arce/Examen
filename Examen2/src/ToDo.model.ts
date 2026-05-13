import mongoose from "mongoose";

const toDoSchema = new mongoose.Schema({

    descripcion:{
        type:String,
        required:true
    }

});

const toDoModel = mongoose.model("Todo", toDoSchema);

export default toDoModel;
import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    status : {type: String,
    enum: ['pending', 'in_progress', 'completed'],
    default: 'pending'}

})

const taskModel = mongoose.model('tasks' , taskSchema);


export default taskModel ;
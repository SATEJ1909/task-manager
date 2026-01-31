import type { Request , Response } from "express"
import taskModel from "../model/index.js";


export const createTask = async(req : Request , res : Response ) =>{
    try {
        const {title , description , status} = req.body ;
        
        const existingTask = await taskModel.findOne({title})

        if(existingTask){
            return res.status(400).json({success : false , message : "Task already exists"})
        }

        const task = await taskModel.create({title , description , status})
        return res.status(201).json({success : true , message : "Task created successfully" , task})
    } catch (error) {
        console.log(error);
        return res.status(500).json({success : false , message : "Something went wrong"})
    }
}


export const updateTask = async(req : Request , res : Response ) =>{
    try {
        const {title , description , status} = req.body ;
        const task = await taskModel.findOneAndUpdate({title} , {description , status} , {new : true})
        return res.status(200).json({success : true , message : "Task updated successfully" , task})
    } catch (error) {
        console.log(error);
        return res.status(500).json({success : false , message : "Something went wrong"})
    }
}

export const deleteTask = async(req : Request , res : Response ) =>{
    try {
        const {title} = req.body ;
        const task = await taskModel.findOneAndDelete({title})
        return res.status(200).json({success : true , message : "Task deleted successfully" , task})
    } catch (error) {
        console.log(error);
        return res.status(500).json({success : false , message : "Something went wrong"})
    }
}

export const viewTask = async(req : Request , res : Response ) =>{
    try {
        const tasks = await taskModel.find()
        return res.status(200).json({success : true , message : "Tasks fetched successfully" , tasks})
    } catch (error) {
        console.log(error);
        return res.status(500).json({success : false , message : "Something went wrong"})
    }
}
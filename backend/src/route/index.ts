import { updateTask , createTask , deleteTask  , viewTask} from "../controller/index.js"
import { Router } from "express";
const taskRouter = Router();
//@ts-ignore
taskRouter.post("/create" , createTask)
//@ts-ignore
taskRouter.put("/update" , updateTask)
//@ts-ignore
taskRouter.delete("/delete" , deleteTask)
//@ts-ignore
taskRouter.get("/view" , viewTask)

export default taskRouter ;
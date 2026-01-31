import 'dotenv/config'
import express from 'express';
import mongoose from 'mongoose'
const app = express();
import cors from 'cors'
const PORT = process.env.PORT || 3000
import taskRouter from './route/index.js';

app.use(express.json());
app.use(cors());
app.use("/api/v1/task" , taskRouter);


async function main(){
    await mongoose.connect(process.env.DATABASE_URL as string)
    app.listen(PORT, ()=>{
        console.log("Server running on the port : " , PORT)
    })
}

main()
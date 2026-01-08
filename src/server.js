import { config } from "dotenv";
import express from "express";
import fileUpload from "express-fileupload";
import IndexRouter from "./routers/index.js"
import fs from "fs";
import { join } from "path";

config()

const app = express()
app.use(express.json())
app.use(fileUpload())
app.use(IndexRouter.userRouter)


app.use((error, req, res, next) =>{
        if (error.status < 500) {
            return res.status(error.status).json({
                    status: error.status,
                    message:error.message,
                    name:error.name
                })
        }else{
            let errorText = `[${new Date().toISOString()}]--${req.method}--${req.ur}--${error.message}\n`
            fs.appendFileSync(join(process.cwd(),'src', 'logs','logger.txt'),errorText)
            const status = Number.isInteger(error.status) ? error.status : 500;
            return res.status(status).json({
                status,
                message:"ImternalServerError"
            })
        }
})

app.listen(process.env.PORT, () => console.log("Server is running"))
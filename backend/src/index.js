import express from "express";
import userRouter from "./user/user.route.js";
import dotenv from "dotenv"
dotenv.config();

const app = express();
app.listen(8080,()=>console.log("server is running on port 8080"));

//database connection 
import mongoose from "mongoose"
mongoose.connect(process.env.DB_URL)
.then(()=> console.log("Database connceted !"))
.catch(()=> console.log("Database is not connected "))

import cookieParser from "cookie-parser"
app.use(cookieParser())
//app leve middleware
import morgan from "morgan"
app.use(morgan('dev'));
app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use((req, res, next) => {
    if (req.url) {
        const [path, query] = req.url.split("?");
        const cleanedPath = path.replace(/\s+$/, '').replace(/%20+$/, '');
        req.url = cleanedPath + (query ? "?" + query : "");
    }
    next();
});
app.use("/api/user",userRouter)

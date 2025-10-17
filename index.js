import express from "express";  //1
import { connectDb } from "./config/db.js";
import userRoutes from "./routes/userRoutes.js"
import dotenv from 'dotenv';



dotenv.config();
connectDb();
const app = express(); //2

app.use(express.json());//4

app.use('/api', userRoutes);

// 5️⃣ Start server //3
app.listen(5000, () => {
    console.log("Server is running on port 5000");
});
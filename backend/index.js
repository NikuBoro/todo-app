import express from "express"
import dotenv from "dotenv"
import mongoose from "mongoose"
import cors from "cors";
import todoRoute from "../backend/routes/todo.route.js";
import userRoute from "../backend/routes/user.route.js";
import cookieParser from "cookie-parser";

const app = express()

dotenv.config()

const PORT = process.env.PORT || 4001
const DB_URI = process.env.MONGODB_URI

//middlewares
app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true,
  methods: "GET, POST, PUT, DELETE",
  allowedHeaders: ["Content-Type", "Authorization"]
}))

//database connection code
try{
  await mongoose.connect(DB_URI)
  console.log("Database connected successfully")
}catch(error){
  console.log("Database connection failed")
}

//routes
app.use("/todo", todoRoute);
app.use("/user", userRoute);


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})



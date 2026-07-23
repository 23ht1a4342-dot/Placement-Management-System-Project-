import express from "express";
import dotenv from "dotenv";
import studentRoutes from "./routes/studentRoutes.js";
import companyRoutes from "./routes/companyRoutes.js";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js"
import cors from "cors";

dotenv.config();

const app = express();

//deployment configuration  
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credientials: true,
  })
);
//Middleware:converts json-object
app.use(express.json());
app.use(cors());//allow all origin for development

//config for loading static files 
//without this images cannot be loaded
app.use("/uploads",express.static("uploads"))

const startServer = async () => {
  try {
    await connectDB();

    app.use("/students", studentRoutes);
    app.use("/companies", companyRoutes);
    app.use("/auth", authRoutes); 

    app.get("/", (req, res) => {
      res.send("This is my Backend");
    });

    app.listen(5000, () => {
      console.log("Server is started at 5000");
    });
  } catch (error) {
    console.error("Failed to start server due to DB connection error.");
  }
};

startServer();


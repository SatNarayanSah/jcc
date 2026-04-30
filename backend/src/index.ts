import "reflect-metadata";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import { AppDataSource, ensureDatabaseExists } from "./config/database";
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";
import academicRoutes from "./routes/academicRoutes";
import programRoutes from "./routes/programRoutes";
import admissionRoutes from "./routes/admissionRoutes";
import studentRoutes from "./routes/studentRoutes";
import { setupSwagger } from "./config/swagger";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();
app.use(cookieParser());
setupSwagger(app);
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

// Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1", academicRoutes);
app.use("/api/v1", programRoutes);
app.use("/api/v1", admissionRoutes);
app.use("/api/v1/students", studentRoutes);

// Root Route
app.get("/", (req, res) => {
  res.send("Nepal CMS API is running...");
});

// Database Connection & Server Start
const startServer = async () => {
  try {
    await ensureDatabaseExists();
    await AppDataSource.initialize();
    console.log("Data Source has been initialized!");
    
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Error during Data Source initialization", error);
  }
};

startServer();

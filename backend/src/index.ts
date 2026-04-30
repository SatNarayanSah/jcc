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
import admissionRoutes from "./routes/admissionRoutes";
import studentRoutes from "./routes/studentRoutes";
import publicRoutes from "./routes/publicRoutes";
import { setupSwagger } from "./config/swagger";
import cookieParser from "cookie-parser";
import { User, UserRole } from "./entities/User";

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

// Request Debugger
app.use((req, res, next) => {
  console.log(`[DEBUG] Incoming Request: ${req.method} ${req.url}`);
  next();
});

// Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/academic", academicRoutes);
app.use("/api/v1/admission", admissionRoutes);
app.use("/api/v1/students", studentRoutes);
app.use("/api/v1/attendance", require("./routes/attendanceRoutes").default);
app.use("/api/v1/exams", require("./routes/examRoutes").default);
app.use("/api/v1/finance", require("./routes/financeRoutes").default);
app.use("/api/v1/library", require("./routes/libraryRoutes").default);
app.use("/api/v1/notices", require("./routes/noticeRoutes").default);
app.use("/api/v1/staff", require("./routes/staffRoutes").default);
app.use("/api/v1/facilities", require("./routes/facilityRoutes").default);
app.use("/api/v1/reports", require("./routes/reportRoutes").default);
app.use("/api/v1/settings", require("./routes/settingsRoutes").default);
app.use("/api/v1/public", publicRoutes);

// Root Route
app.get("/", (req, res) => {
  res.send("Nepal CMS API is running...");
});

import * as bcrypt from "bcryptjs";
import crypto from "crypto";
import { sendVerificationEmail } from "./utils/email";

const seedSuperAdmin = async () => {
  const userRepository = AppDataSource.getRepository(User);
  const superAdmin = await userRepository.findOne({
    where: { role: UserRole.SUPER_ADMIN },
  });

  // Use env when available so forgot-password / verification flows work out of the box.
  // Falls back to historical default for existing setups.
  const DEFAULT_EMAIL =
    process.env.SUPER_ADMIN_EMAIL ||
    process.env.DEFAULT_SUPER_ADMIN_EMAIL ||
    process.env.SMTP_USER ||
    "satyamsh086@gmail.com";

  if (!superAdmin) {
    console.log("No Super Admin found. Creating default...");
    const hashedPassword = await bcrypt.hash("superadmin123", 12);
    const verificationToken = crypto.randomBytes(32).toString("hex");

    const newUser = userRepository.create({
      username: "superadmin",
      email: DEFAULT_EMAIL,
      password: hashedPassword,
      role: UserRole.SUPER_ADMIN,
      isActive: true,
      isEmailVerified: false,
      mustChangePassword: false,
      emailVerificationToken: verificationToken,
    });

    await userRepository.save(newUser);
    console.log(`Default Super Admin created with email: ${DEFAULT_EMAIL}`);

    try {
      await sendVerificationEmail(DEFAULT_EMAIL, verificationToken);
      console.log(`Verification email sent to ${DEFAULT_EMAIL}`);
    } catch (err) {
      console.log(
        "Could not send verification email (check SMTP config):",
        (err as Error).message
      );
    }
  } else {
    // Ensure email is correct
    let emailChanged = false;
    if (superAdmin.email !== DEFAULT_EMAIL) {
      superAdmin.email = DEFAULT_EMAIL;
      await userRepository.save(superAdmin);
      emailChanged = true;
      console.log(`Super Admin email updated to ${DEFAULT_EMAIL}`);
    }

    // If not verified, ensure there's a token and send verification email once.
    if (!superAdmin.isEmailVerified) {
      if (emailChanged || !superAdmin.emailVerificationToken) {
        const verificationToken = crypto.randomBytes(32).toString("hex");
        superAdmin.emailVerificationToken = verificationToken;
        await userRepository.save(superAdmin);

        try {
          await sendVerificationEmail(DEFAULT_EMAIL, verificationToken);
          console.log(`Verification email sent to ${DEFAULT_EMAIL}`);
        } catch (err) {
          console.log(
            "Could not send verification email (check SMTP config):",
            (err as Error).message
          );
        }
      }
    }
  }
};

// Database Connection & Server Start
const startServer = async () => {
  try {
    await ensureDatabaseExists();
    await AppDataSource.initialize();
    console.log("Data Source has been initialized!");

    await seedSuperAdmin();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Error during Data Source initialization", error);
  }
};

startServer();

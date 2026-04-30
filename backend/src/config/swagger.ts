import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import { Express } from "express";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Nepal College Management System API",
      version: "1.0.0",
      description: "Complete API documentation for the Nepal CMS Backend",
      contact: {
        name: "API Support",
        email: "support@collegecms.com",
      },
      license: {
        name: "MIT",
        url: "https://opensource.org/licenses/MIT",
      },
    },
    servers: [
      {
        url: "http://localhost:5000",
        description: "Development server",
      },
      {
        url: "https://api.collegecms.com",
        description: "Production server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "JWT Authorization header using the Bearer scheme",
        },
      },
      schemas: {
        User: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            email: { type: "string", format: "email" },
            password: { type: "string", format: "password" },
            name: { type: "string" },
            role: { type: "string", enum: ["super_admin", "admin", "teacher", "student", "librarian", "staff"] },
            phone: { type: "string" },
            isActive: { type: "boolean" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        Student: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            userId: { type: "string", format: "uuid" },
            rollNumber: { type: "string" },
            firstName: { type: "string" },
            lastName: { type: "string" },
            dateOfBirth: { type: "string", format: "date" },
            gender: { type: "string", enum: ["male", "female", "other"] },
            address: { type: "string" },
            phone: { type: "string" },
            email: { type: "string", format: "email" },
            classId: { type: "string", format: "uuid" },
            admissionDate: { type: "string", format: "date" },
            status: { type: "string", enum: ["active", "inactive", "graduated"] },
          },
        },
        Mark: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            studentId: { type: "string", format: "uuid" },
            examId: { type: "string", format: "uuid" },
            courseId: { type: "string", format: "uuid" },
            marks: { type: "number", minimum: 0, maximum: 100 },
            grade: { type: "string" },
            comments: { type: "string" },
          },
        },
        Exam: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            name: { type: "string" },
            classId: { type: "string", format: "uuid" },
            courseId: { type: "string", format: "uuid" },
            examDate: { type: "string", format: "date" },
            totalMarks: { type: "number" },
            passingMarks: { type: "number" },
            resultsPublished: { type: "boolean" },
          },
        },
        Attendance: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            studentId: { type: "string", format: "uuid" },
            classId: { type: "string", format: "uuid" },
            date: { type: "string", format: "date" },
            status: { type: "string", enum: ["present", "absent", "late"] },
          },
        },
        Payment: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            studentId: { type: "string", format: "uuid" },
            amount: { type: "number" },
            paymentDate: { type: "string", format: "date" },
            paymentMethod: { type: "string", enum: ["cash", "cheque", "bank_transfer", "card"] },
            receiptNumber: { type: "string" },
            status: { type: "string", enum: ["pending", "completed", "cancelled"] },
          },
        },
        Notice: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            title: { type: "string" },
            content: { type: "string" },
            category: { type: "string" },
            publishDate: { type: "string", format: "date" },
            expiryDate: { type: "string", format: "date" },
            createdBy: { type: "string", format: "uuid" },
          },
        },
        Class: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            name: { type: "string" },
            programId: { type: "string", format: "uuid" },
            capacity: { type: "number" },
            classTeacher: { type: "string", format: "uuid" },
            academicYearId: { type: "string", format: "uuid" },
          },
        },
        Course: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            name: { type: "string" },
            code: { type: "string" },
            credits: { type: "number" },
            description: { type: "string" },
            programId: { type: "string", format: "uuid" },
          },
        },
        Program: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            name: { type: "string" },
            code: { type: "string" },
            duration: { type: "number", description: "Duration in years" },
            level: { type: "string", enum: ["diploma", "bachelor", "master"] },
            description: { type: "string" },
          },
        },
        AcademicYear: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            startYear: { type: "number" },
            endYear: { type: "number" },
            isCurrent: { type: "boolean" },
            startDate: { type: "string", format: "date" },
            endDate: { type: "string", format: "date" },
          },
        },
        Error: {
          type: "object",
          properties: {
            success: { type: "boolean", default: false },
            message: { type: "string" },
            error: { type: "object" },
          },
        },
        Success: {
          type: "object",
          properties: {
            success: { type: "boolean", default: true },
            message: { type: "string" },
            data: { type: "object" },
          },
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
    tags: [
      { name: "Authentication", description: "User authentication endpoints" },
      { name: "Users", description: "User management endpoints" },
      { name: "Academic", description: "Academic management endpoints" },
      { name: "Students", description: "Student management endpoints" },
      { name: "Admission", description: "Admission management endpoints" },
      { name: "Attendance", description: "Attendance tracking endpoints" },
      { name: "Exams", description: "Exam and marks management endpoints" },
      { name: "Finance", description: "Finance and payment endpoints" },
      { name: "Library", description: "Library management endpoints" },
      { name: "Notices", description: "Notice management endpoints" },
      { name: "Staff", description: "Staff management endpoints" },
      { name: "Facilities", description: "College facilities management" },
      { name: "Reports", description: "Reports and analytics endpoints" },
      { name: "Settings", description: "College settings configuration" },
    ],
  },
  apis: ["./src/routes/*.ts", "./src/controllers/*.ts"],
};

const specs = swaggerJsdoc(options);

export const setupSwagger = (app: Express) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs, {
    swaggerOptions: {
      persistAuthorization: true,
      displayOperationId: false,
    },
    customCss: `.swagger-ui .topbar { display: none }`,
  }));
  console.log("Swagger UI is available at /api-docs");
};

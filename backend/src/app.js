import express from "express";
import auditRouter from "./routes/auditRoutes.js"
import cors from 'cors';

const app = express();

// Allow requests from your frontend
// app.use(cors({
//   origin: 'http://localhost:5173',
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
//   allowedHeaders: ['Content-Type', 'Authorization']
// }));

app.use(
    cors({
        origin: [
            process.env.CLIENT_URL,
            process.env.PRODUCTION_CLIENT_URL
        ],
        methods: ["GET", "POST"],
        credentials: true
    })
);




app.use(express.json());

app.use("/api", auditRouter);

export default app;
import express from "express";
import auditRouter from "./routes/auditRoutes.js"
import cors from 'cors';

const app = express();

app.use(
    cors({
        origin: [
            'http://localhost:3000',
            'https://page-plus-murex.vercel.app'
        ],
        methods: ["GET", "POST"],
        credentials: true
    })
);

app.use(express.json());

app.use("/api", auditRouter);

export default app;
import express from "express";
import cors from "cors";

// Local import
import { authRouter } from "./routes/auth.route";

export const app = express();

const corsOption = {
  origin: process.env.FRONTEND_URL,
  methods: ["GET", "POST", "PATCH", "PUT", "DELETE"],
  credentials: true,
};

app.use(express.json());
app.use(cors(corsOption));
app.use("/auth", authRouter);

import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import candidateRoutes from "./routes/candidateRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

dotenv.config();
console.log("Server Key:", process.env.GEMINI_API_KEY);

connectDB();

const app = express();

app.use(cors());

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/candidates", candidateRoutes);
app.use("/api/analyzeResume", aiRoutes);

app.get("/", (req, res) => {
    res.json({
        message: "RecruitFlow CRM API Running"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
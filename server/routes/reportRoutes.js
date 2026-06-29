import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { createReport, getUserReports } from "../controllers/reportController.js";

const router = express.Router();

router.post("/create", authMiddleware, createReport);
router.get("/myreports", authMiddleware, getUserReports);

export default router;
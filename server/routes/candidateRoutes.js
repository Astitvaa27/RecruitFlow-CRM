import express from "express";
import protect from "../middleware/authMiddleware.js";

import {
  getCandidates,
  addCandidate,
  updateCandidate,
  deleteCandidate,
  getCandidateById,
} from "../controllers/candidateController.js";

const router = express.Router();

router.use(protect);

router.get("/", getCandidates);

router.get("/:id", getCandidateById);

router.post("/", addCandidate);

router.put("/:id", updateCandidate);

router.delete("/:id", deleteCandidate);

export default router;
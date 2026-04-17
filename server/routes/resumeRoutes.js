import express from "express";
import { upload } from "../middleware/upload.js";
import { extractText } from "../utils/parser.js";
import { analyzeResume } from "../utils/analyzer.js";

const router = express.Router();

router.post("/analyze", upload.single("resume"), async (req, res) => {
  try {
    console.log("FILE:", req.file); // 👈 check file

    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const text = await extractText(req.file.buffer);

    console.log("TEXT:", text.substring(0, 100)); 
    const result = analyzeResume(text);

    res.json(result);
  } catch (error) {
    console.log("ERROR HERE ", error); 
    res.status(500).json({ error: error.message });
  }
});

export default router;
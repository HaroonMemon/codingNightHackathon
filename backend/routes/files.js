const express = require("express");
const router = express.Router();
const multer = require("multer");
const cloudinary = require("cloudinary").v2;
const streamifier = require("streamifier");
const auth = require("../middleware/auth");
const File = require("../models/File");
const AiInsight = require("../models/AiInsight");

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = multer.memoryStorage();
const upload = multer({ storage });

// Upload Report
router.post("/upload", auth, upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ msg: "No file uploaded" });

    const streamUpload = (buffer) => {
      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { resource_type: "auto" },
          (error, result) => {
            if (result) resolve(result);
            else reject(error);
          }
        );
        streamifier.createReadStream(buffer).pipe(stream);
      });
    };

    const result = await streamUpload(req.file.buffer);

    // Save File
    const file = new File({
      user: req.user.id,
      originalName: req.file.originalname,
      url: result.secure_url,
      type: req.file.mimetype.includes("pdf") ? "pdf" : "image",
      date: req.body.date || new Date(),
    });
    await file.save();

    // Mock Gemini Response
    const ai = new AiInsight({
      file: file._id,
      summaryEN: `This is an AI mock summary for ${req.file.originalname}.`,
      summaryRomanUrdu: `Yeh ek mock AI summary hai ${req.file.originalname} ki.`,
      doctorQuestions: ["Kya yeh values normal hain?", "Doctor se kya poochna chahiye?"],
      suggestions: ["Zyada pani piyen", "Healthy diet follow karen"],
    });
    await ai.save();

    file.aiInsight = ai._id;
    await file.save();

    res.json({ file, ai });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// Get all reports
router.get("/", auth, async (req, res) => {
  const files = await File.find({ user: req.user.id }).populate("aiInsight");
  res.json(files);
});

// Get single report
router.get("/:id", auth, async (req, res) => {
  const file = await File.findById(req.params.id).populate("aiInsight");
  if (!file) return res.status(404).json({ msg: "File not found" });
  res.json(file);
});

module.exports = router;

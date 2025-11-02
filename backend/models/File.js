const mongoose = require("mongoose");

const FileSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    originalName: String,
    url: String,
    type: String,
    date: Date,
    aiInsight: { type: mongoose.Schema.Types.ObjectId, ref: "AiInsight" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("File", FileSchema);

const mongoose = require("mongoose");

const AiInsightSchema = new mongoose.Schema(
  {
    file: { type: mongoose.Schema.Types.ObjectId, ref: "File" },
    summaryEN: String,
    summaryRomanUrdu: String,
    doctorQuestions: [String],
    suggestions: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("AiInsight", AiInsightSchema);

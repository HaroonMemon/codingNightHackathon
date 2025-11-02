const mongoose = require("mongoose");

const VitalsSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    bp: String,
    sugar: Number,
    weight: Number,
    date: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Vitals", VitalsSchema);

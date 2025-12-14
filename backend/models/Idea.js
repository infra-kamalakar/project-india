const mongoose = require("mongoose");

const IdeaSchema = new mongoose.Schema({
  title: String,
  description: String,
  category: String,
  votes: { type: Number, default: 0 },
  isHidden: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

IdeaSchema.index({ votes: -1 });

module.exports = mongoose.model("Idea", IdeaSchema);
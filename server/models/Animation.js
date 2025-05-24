const mongoose = require('mongoose');

const animationSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, enum: ['expression', 'movement', 'action'], required: true },
  characterType: { type: String, enum: ['human', 'animal', 'bird', 'vehicle', 'abstract'], required: true },
  filePath: { type: String, required: true },
  tags: [String],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Animation', animationSchema);
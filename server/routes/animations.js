const express = require('express');
const router = express.Router();
const Animation = require('../models/Animation');

router.get('/', async (req, res) => {
  try {
    const { category, characterType, tags } = req.query;
    const query = {};
    if (category) query.category = category;
    if (characterType) query.characterType = characterType;
    if (tags) query.tags = { $in: tags.split(',') };
    const animations = await Animation.find(query);
    res.json(animations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const animation = await Animation.findById(req.params.id);
    if (!animation) return res.status(404).json({ error: 'Animation not found' });
    res.json(animation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
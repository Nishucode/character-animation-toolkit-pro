const mongoose = require('mongoose');
const Animation = require('./models/Animation');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.error('MongoDB Error:', err));

const animations = [
  {
    name: 'Smile',
    category: 'expression',
    characterType: 'human',
    filePath: '/assets/smile.fbx',
    tags: ['Pixar', 'happy', 'facial'],
  },
  {
    name: 'Bark',
    category: 'action',
    characterType: 'animal',
    filePath: '/assets/bark.fbx',
    tags: ['dog', 'sound', 'action'],
  },
  {
    name: 'Drive Forward',
    category: 'movement',
    characterType: 'vehicle',
    filePath: '/assets/drive_forward.fbx',
    tags: ['car', 'motion', 'vehicle'],
  },
];

const seedDB = async () => {
  try {
    await Animation.deleteMany({});
    await Animation.insertMany(animations);
    console.log('Database seeded');
    process.exit();
  } catch (error) {
    console.error('Seed Error:', error);
    process.exit(1);
  }
};

seedDB();
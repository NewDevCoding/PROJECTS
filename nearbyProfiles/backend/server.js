const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

// Middleware
app.use(cors());
app.use(express.json());

// Ensure data file exists
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify({profiles: []}));
}

// Helper functions
function readData() {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading data:', error);
    return {profiles: []};
  }
}

function writeData(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing data:', error);
    return false;
  }
}

// Routes
app.get('/api/health', (req, res) => {
  res.json({status: 'ok', timestamp: new Date().toISOString()});
});

// Create profile
app.post('/api/profile', (req, res) => {
  const {name, bio, avatarUrl} = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({error: 'Name is required'});
  }

  const data = readData();
  const newProfile = {
    id: generateId(),
    name: name.trim(),
    bio: bio ? bio.trim() : '',
    avatarUrl: avatarUrl || null,
    createdAt: new Date().toISOString(),
  };

  data.profiles.push(newProfile);
  writeData(data);

  res.status(201).json(newProfile);
});

// Get profile by ID
app.get('/api/profile/:id', (req, res) => {
  const {id} = req.params;
  const data = readData();
  const profile = data.profiles.find(p => p.id === id);

  if (!profile) {
    return res.status(404).json({error: 'Profile not found'});
  }

  res.json(profile);
});

// Update profile
app.put('/api/profile/:id', (req, res) => {
  const {id} = req.params;
  const {name, bio, avatarUrl} = req.body;

  const data = readData();
  const profileIndex = data.profiles.findIndex(p => p.id === id);

  if (profileIndex === -1) {
    return res.status(404).json({error: 'Profile not found'});
  }

  const profile = data.profiles[profileIndex];
  if (name !== undefined) profile.name = name.trim();
  if (bio !== undefined) profile.bio = bio.trim();
  if (avatarUrl !== undefined) profile.avatarUrl = avatarUrl;

  data.profiles[profileIndex] = profile;
  writeData(data);

  res.json(profile);
});

// Get all profiles (for debugging)
app.get('/api/profiles', (req, res) => {
  const data = readData();
  res.json(data.profiles);
});

// Helper function to generate ID
function generateId() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

// Start server
const server = app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📁 Data file: ${DATA_FILE}`);
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use.`);
    console.log(`💡 Options:`);
    console.log(`   1. Kill the process using port ${PORT}:`);
    console.log(`      Windows: netstat -ano | findstr :${PORT} (find PID), then: taskkill /PID <PID> /F`);
    console.log(`   2. Use a different port: PORT=3001 npm start`);
    console.log(`   3. Find and stop the other server instance`);
    process.exit(1);
  } else {
    console.error('Server error:', error);
    process.exit(1);
  }
});


const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const kuralsRoutes = require('./routes/kurals');
const searchRoutes = require('./routes/search');
const favoritesRoutes = require('./routes/favorites');

const app = express();
const PORT = 3000;

const dataDir = path.join(__dirname, 'data');
const kuralsPath = path.join(dataDir, 'kurals.json');
const favoritesPath = path.join(dataDir, 'favorites.json');

function ensureDataFiles() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(kuralsPath)) {
    fs.writeFileSync(kuralsPath, JSON.stringify({ kurals: [] }, null, 2));
  }
  if (!fs.existsSync(favoritesPath)) {
    fs.writeFileSync(favoritesPath, JSON.stringify([], null, 2));
  }
}

ensureDataFiles();

app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.use((req, res, next) => {
  req.dataPaths = { kuralsPath, favoritesPath };
  next();
});

app.use('/api/kurals', kuralsRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/favorites', favoritesRoutes);

app.listen(PORT, () => {
  console.log(`Thirukkural backend running on port ${PORT}`);
});

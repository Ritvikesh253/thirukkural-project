const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'data');
const kuralsPath = path.join(dataDir, 'kurals.json');
const favoritesPath = path.join(dataDir, 'favorites.json');

function readJson(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) {
      return fallback;
    }
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch (error) {
    return fallback;
  }
}

function writeJson(filePath, data) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

function loadKurals() {
  return readJson(kuralsPath, { kurals: [], chapters: [] });
}

function saveKurals(data) {
  writeJson(kuralsPath, data);
}

function loadFavorites() {
  return readJson(favoritesPath, []);
}

function saveFavorites(favorites) {
  writeJson(favoritesPath, favorites);
}

module.exports = {
  loadKurals,
  saveKurals,
  loadFavorites,
  saveFavorites
};

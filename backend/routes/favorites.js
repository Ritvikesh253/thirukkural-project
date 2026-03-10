const express = require('express');
const fs = require('fs');

const router = express.Router();

function loadFavorites(filePath) {
  if (!fs.existsSync(filePath)) {
    return [];
  }
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw);
}

function saveFavorites(filePath, favorites) {
  fs.writeFileSync(filePath, JSON.stringify(favorites, null, 2));
}

router.get('/', (req, res) => {
  const { favoritesPath } = req.dataPaths;
  const favorites = loadFavorites(favoritesPath);
  res.json(favorites);
});

router.post('/', (req, res) => {
  const { favoritesPath } = req.dataPaths;
  const { number } = req.body;
  const kuralNumber = parseInt(number, 10);

  if (!kuralNumber) {
    return res.status(400).json({ message: 'Invalid kural number' });
  }

  const favorites = loadFavorites(favoritesPath);
  if (!favorites.includes(kuralNumber)) {
    favorites.push(kuralNumber);
  }

  saveFavorites(favoritesPath, favorites);
  res.json(favorites);
});

router.delete('/:number', (req, res) => {
  const { favoritesPath } = req.dataPaths;
  const kuralNumber = parseInt(req.params.number, 10);

  if (!kuralNumber) {
    return res.status(400).json({ message: 'Invalid kural number' });
  }

  const favorites = loadFavorites(favoritesPath).filter(num => num !== kuralNumber);
  saveFavorites(favoritesPath, favorites);
  res.json(favorites);
});

module.exports = router;

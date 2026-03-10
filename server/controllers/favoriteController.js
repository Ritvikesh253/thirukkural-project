const { loadFavorites, saveFavorites, loadKurals } = require('../config/database');
const { formatResponse } = require('../utils/helpers');

function getFavorites(req, res) {
  const favorites = loadFavorites();
  return res.json(formatResponse(favorites, 'Favorites fetched', true));
}

function addToFavorites(req, res) {
  const { number } = req.body;
  const kuralNumber = parseInt(number, 10);

  if (!kuralNumber) {
    return res.status(400).json(formatResponse(null, 'Invalid kural number', false));
  }

  const data = loadKurals();
  const exists = data.kurals.some(k => k.number === kuralNumber);
  if (!exists) {
    return res.status(404).json(formatResponse(null, 'Kural not found', false));
  }

  const favorites = loadFavorites();
  if (!favorites.includes(kuralNumber)) {
    favorites.push(kuralNumber);
  }

  saveFavorites(favorites);
  return res.json(formatResponse(favorites, 'Added to favorites', true));
}

function removeFromFavorites(req, res) {
  const kuralNumber = parseInt(req.params.number, 10);
  if (!kuralNumber) {
    return res.status(400).json(formatResponse(null, 'Invalid kural number', false));
  }

  const favorites = loadFavorites().filter(num => num !== kuralNumber);
  saveFavorites(favorites);
  return res.json(formatResponse(favorites, 'Removed from favorites', true));
}

module.exports = {
  getFavorites,
  addToFavorites,
  removeFromFavorites
};

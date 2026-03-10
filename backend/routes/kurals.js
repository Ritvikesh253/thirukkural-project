const express = require('express');
const fs = require('fs');

const router = express.Router();

function loadKurals(filePath) {
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw);
}

router.get('/', (req, res) => {
  const { kuralsPath } = req.dataPaths;
  const data = loadKurals(kuralsPath);
  res.json(data.kurals || []);
});

router.get('/random', (req, res) => {
  const { kuralsPath } = req.dataPaths;
  const data = loadKurals(kuralsPath);
  const kurals = data.kurals || [];
  if (!kurals.length) {
    return res.status(404).json({ message: 'No kurals found' });
  }
  const randomIndex = Math.floor(Math.random() * kurals.length);
  res.json(kurals[randomIndex]);
});

router.get('/:number', (req, res) => {
  const { kuralsPath } = req.dataPaths;
  const data = loadKurals(kuralsPath);
  const number = parseInt(req.params.number, 10);
  const kural = (data.kurals || []).find(k => k.number === number);
  if (!kural) {
    return res.status(404).json({ message: 'Kural not found' });
  }
  res.json(kural);
});

module.exports = router;

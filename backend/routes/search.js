const express = require('express');
const fs = require('fs');

const router = express.Router();

function loadKurals(filePath) {
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw);
}

router.get('/', (req, res) => {
  const { kuralsPath } = req.dataPaths;
  const { q, lang = 'all' } = req.query;

  if (!q || String(q).trim().length < 2) {
    return res.status(400).json({ message: 'Query must be at least 2 characters' });
  }

  const term = String(q).toLowerCase();
  const data = loadKurals(kuralsPath);
  const results = (data.kurals || []).filter(kural => {
    if (lang === 'all' || lang === 'ta') {
      const tamilText = `${kural.tamil?.line1 || ''} ${kural.tamil?.line2 || ''}`.toLowerCase();
      if (tamilText.includes(term)) return true;
    }
    if (lang === 'all' || lang !== 'ta') {
      return Object.entries(kural.translations || {}).some(([code, text]) => {
        if (lang === 'all' || lang === code) {
          return String(text).toLowerCase().includes(term);
        }
        return false;
      });
    }
    return false;
  });

  res.json(results);
});

module.exports = router;

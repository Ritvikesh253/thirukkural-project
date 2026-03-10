const express = require('express');
const {
  getAllKurals,
  getKuralByNumber,
  getRandomKural,
  getKuralsByChapter,
  getKuralsByBook,
  filterByLanguage
} = require('../controllers/kuralController');

const router = express.Router();

router.get('/', getAllKurals);
router.get('/random', getRandomKural);
router.get('/chapter/:chapterNumber', getKuralsByChapter);
router.get('/book/:bookName', getKuralsByBook);
router.get('/language/:lang', filterByLanguage);
router.get('/:number', getKuralByNumber);

module.exports = router;

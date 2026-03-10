const { loadKurals } = require('../config/database');
const { paginate, filterByLanguage: filterLang, formatResponse } = require('../utils/helpers');

function getAllKurals(req, res) {
  const { page = 1, limit = 10 } = req.query;
  const data = loadKurals();
  const paged = paginate(data.kurals, page, limit);

  res.json(formatResponse(paged.items, 'Kurals fetched', true, paged.pagination));
}

function getKuralByNumber(req, res) {
  const number = parseInt(req.params.number, 10);
  const data = loadKurals();
  const kural = data.kurals.find(k => k.number === number);

  if (!kural) {
    return res.status(404).json(formatResponse(null, 'Kural not found', false));
  }

  return res.json(formatResponse(kural, 'Kural fetched', true));
}

function getRandomKural(req, res) {
  const data = loadKurals();
  if (!data.kurals.length) {
    return res.status(404).json(formatResponse(null, 'No kurals available', false));
  }

  const randomIndex = Math.floor(Math.random() * data.kurals.length);
  return res.json(formatResponse(data.kurals[randomIndex], 'Random kural', true));
}

function getKuralsByChapter(req, res) {
  const chapterNumber = parseInt(req.params.chapterNumber, 10);
  const data = loadKurals();
  const start = (chapterNumber - 1) * 10 + 1;
  const end = chapterNumber * 10;
  const result = data.kurals.filter(k => k.number >= start && k.number <= end);

  return res.json(formatResponse(result, 'Chapter kurals', true));
}

function getKuralsByBook(req, res) {
  const bookName = String(req.params.bookName || '').toLowerCase();
  const data = loadKurals();
  const result = data.kurals.filter(k => k.chapter?.book === bookName);

  return res.json(formatResponse(result, 'Book kurals', true));
}

function filterByLanguage(req, res) {
  const lang = String(req.params.lang || '').toLowerCase();
  const data = loadKurals();
  const result = filterLang(data.kurals, lang);

  return res.json(formatResponse(result, 'Language filtered kurals', true));
}

module.exports = {
  getAllKurals,
  getKuralByNumber,
  getRandomKural,
  getKuralsByChapter,
  getKuralsByBook,
  filterByLanguage
};

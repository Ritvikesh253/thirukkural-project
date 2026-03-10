const { loadKurals } = require('../config/database');
const { formatResponse } = require('../utils/helpers');

function getStatistics(req, res) {
  const data = loadKurals();
  const totalKurals = data.kurals.length;
  const totalChapters = data.chapters?.length || 0;
  const books = getBookCounts(data.kurals);

  return res.json(formatResponse({
    totalKurals,
    totalChapters,
    books
  }, 'Statistics', true));
}

function getBookCounts(kurals) {
  return kurals.reduce((acc, k) => {
    const book = k.chapter?.book || 'unknown';
    acc[book] = (acc[book] || 0) + 1;
    return acc;
  }, {});
}

function getBookStats(req, res) {
  const data = loadKurals();
  const counts = getBookCounts(data.kurals);
  return res.json(formatResponse(counts, 'Book stats', true));
}

function getChapterStats(req, res) {
  const data = loadKurals();
  const counts = data.kurals.reduce((acc, k) => {
    const chapterNumber = k.chapter?.number || Math.ceil(k.number / 10);
    acc[chapterNumber] = (acc[chapterNumber] || 0) + 1;
    return acc;
  }, {});

  return res.json(formatResponse(counts, 'Chapter stats', true));
}

module.exports = {
  getStatistics,
  getBookStats,
  getChapterStats
};

const { loadKurals } = require('../config/database');
const { searchInText, formatResponse } = require('../utils/helpers');

function searchKurals(req, res) {
  const { q, lang = 'all' } = req.query;
  if (!q || String(q).trim().length < 2) {
    return res.status(400).json(formatResponse([], 'Query must be at least 2 characters', false));
  }

  const data = loadKurals();
  const keyword = String(q).toLowerCase();
  const results = data.kurals.filter(k => {
    if (lang === 'all' || lang === 'ta') {
      if (searchInText(`${k.tamil.line1} ${k.tamil.line2}`, keyword)) return true;
    }
    if (lang === 'all' || lang !== 'ta') {
      return Object.keys(k.translations).some(code => {
        if (lang === 'all' || lang === code) {
          return searchInText(k.translations[code], keyword);
        }
        return false;
      });
    }
    return false;
  });

  return res.json(formatResponse(results, 'Search results', true));
}

function advancedSearch(req, res) {
  const { keyword, lang = 'all', book, chapter } = req.query;
  if (!keyword || String(keyword).trim().length < 2) {
    return res.status(400).json(formatResponse([], 'Keyword must be at least 2 characters', false));
  }

  const data = loadKurals();
  const term = String(keyword).toLowerCase();
  let results = data.kurals;

  if (book) {
    results = results.filter(k => k.chapter?.book === String(book).toLowerCase());
  }

  if (chapter) {
    const chapterNumber = parseInt(chapter, 10);
    const start = (chapterNumber - 1) * 10 + 1;
    const end = chapterNumber * 10;
    results = results.filter(k => k.number >= start && k.number <= end);
  }

  results = results.filter(k => {
    if (lang === 'all' || lang === 'ta') {
      if (searchInText(`${k.tamil.line1} ${k.tamil.line2}`, term)) return true;
    }
    if (lang === 'all' || lang !== 'ta') {
      return Object.keys(k.translations).some(code => {
        if (lang === 'all' || lang === code) {
          return searchInText(k.translations[code], term);
        }
        return false;
      });
    }
    return false;
  });

  return res.json(formatResponse(results, 'Advanced search results', true));
}

module.exports = {
  searchKurals,
  advancedSearch
};

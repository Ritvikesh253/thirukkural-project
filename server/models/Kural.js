const LANG_CODES = ['ta', 'en', 'hi', 'te', 'ur'];

function isValidKural(kural) {
  if (!kural || typeof kural !== 'object') return false;
  if (!Number.isInteger(kural.number)) return false;
  if (!kural.tamil || !kural.tamil.line1 || !kural.tamil.line2) return false;
  if (!kural.translations || typeof kural.translations !== 'object') return false;

  return LANG_CODES.every((lang) => {
    if (lang === 'ta') return true;
    return Object.prototype.hasOwnProperty.call(kural.translations, lang);
  });
}

function normalizeKural(kural) {
  return {
    number: kural.number,
    chapter: kural.chapter || null,
    tamil: {
      line1: String(kural.tamil?.line1 || '').trim(),
      line2: String(kural.tamil?.line2 || '').trim()
    },
    translations: {
      en: String(kural.translations?.en || '').trim(),
      hi: String(kural.translations?.hi || '').trim(),
      te: String(kural.translations?.te || '').trim(),
      ur: String(kural.translations?.ur || '').trim()
    }
  };
}

module.exports = {
  isValidKural,
  normalizeKural
};

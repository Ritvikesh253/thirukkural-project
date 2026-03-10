const fs = require('fs');
const path = require('path');

const RAW_FILES = {
  tamil: 'data/raw/tamil_raw.txt',
  english: 'data/raw/english_raw.txt',
  hindi: 'data/raw/hindi_raw.txt',
  telugu: 'data/raw/telugu_raw.txt',
  urdu: 'data/raw/urdu_raw.txt'
};

const OUTPUT_FILE = 'data/kurals.json';

const LANGUAGE_CODE_MAP = {
  Tamil: 'ta',
  English: 'en',
  Hindi: 'hi',
  Telugu: 'te',
  Urdu: 'ur'
};

const CHAPTER_NAMES = {
  ta: 'கடவுள் வாழ்த்து',
  en: 'The Praise of God',
  hi: 'ईश्वर की स्तुति',
  te: 'దేవుని స్తుతి',
  ur: 'خدا کی تعریف'
};

function getChapterNumber(kuralNumber) {
  return Math.ceil(kuralNumber / 10);
}

function getBookByChapter(chapterNumber) {
  if (chapterNumber >= 1 && chapterNumber <= 38) return 'aram';
  if (chapterNumber >= 39 && chapterNumber <= 108) return 'porul';
  return 'inbam';
}

function splitTamilText(tamilText) {
  const words = String(tamilText || '').trim().split(/\s+/);
  const line1 = words.slice(0, 4).join(' ');
  const line2 = words.slice(4).join(' ');
  return { line1, line2 };
}

function normalizeText(lines) {
  return lines.join(' ').replace(/\s+/g, ' ').trim();
}

function parseTamilRaw(content) {
  const lines = content.split(/\r?\n/);
  const map = new Map();

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const match = line.match(/^\s*(\d+)\.\s*(.+)$/);
    if (!match) continue;

    const number = parseInt(match[1], 10);
    const line1 = match[2].trim();
    let j = i + 1;
    while (j < lines.length && lines[j].trim() === '') {
      j += 1;
    }
    const line2 = lines[j] ? lines[j].trim() : '';
    map.set(number, { line1, line2 });
    i = j;
  }

  return map;
}

function parseTranslationRaw(content, langLabelRegex) {
  const lines = content.split(/\r?\n/);
  const translations = new Map();
  const tamilFallback = new Map();
  let currentNumber = null;
  let readingTamil = false;
  let readingTranslation = false;
  let tamilLines = [];
  let translationLines = [];

  function commit() {
    if (!currentNumber) return;

    if (tamilLines.length) {
      const tamilText = normalizeText(tamilLines);
      tamilFallback.set(currentNumber, tamilText);
    }

    if (translationLines.length) {
      const translationText = normalizeText(translationLines);
      translations.set(currentNumber, translationText);
    }
  }

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i];
    const line = raw.trim();

    if (!line) {
      continue;
    }

    const numberMatch = line.match(/^#?(\d+)\.?$/);
    if (numberMatch) {
      commit();
      currentNumber = parseInt(numberMatch[1], 10);
      readingTamil = false;
      readingTranslation = false;
      tamilLines = [];
      translationLines = [];
      continue;
    }

    if (/^Tamil(\s+version)?\s*:\s*$/i.test(line)) {
      readingTamil = true;
      readingTranslation = false;
      continue;
    }

    if (langLabelRegex.test(line)) {
      readingTamil = false;
      readingTranslation = true;
      continue;
    }

    if (currentNumber && readingTamil) {
      tamilLines.push(line);
    } else if (currentNumber && readingTranslation) {
      translationLines.push(line);
    }
  }

  commit();
  return { translations, tamilFallback };
}

function buildKuralData(rawData) {
  const tamilMap = parseTamilRaw(rawData.tamil);
  const englishData = parseTranslationRaw(rawData.english, /^English\s*:\s*$/i);
  const hindiData = parseTranslationRaw(rawData.hindi, /^Hindi\s*:\s*$/i);
  const teluguData = parseTranslationRaw(rawData.telugu, /^Telugu(\s+version)?\s*:\s*$/i);
  const urduData = parseTranslationRaw(rawData.urdu, /^Urdu\s*:\s*$/i);

  const numbers = new Set([
    ...tamilMap.keys(),
    ...englishData.translations.keys(),
    ...hindiData.translations.keys(),
    ...teluguData.translations.keys(),
    ...urduData.translations.keys()
  ]);

  const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

  const kurals = sortedNumbers.map((number) => {
    let tamil = tamilMap.get(number);
    if (!tamil) {
      const fallback = englishData.tamilFallback.get(number) ||
        hindiData.tamilFallback.get(number) ||
        teluguData.tamilFallback.get(number) ||
        urduData.tamilFallback.get(number) ||
        '';
      const split = splitTamilText(fallback);
      tamil = { line1: split.line1, line2: split.line2 };
    }

    const chapterNumber = getChapterNumber(number);
    const book = getBookByChapter(chapterNumber);

    return {
      number,
      chapter: {
        number: chapterNumber,
        name: {
          ta: CHAPTER_NAMES.ta,
          en: CHAPTER_NAMES.en,
          hi: CHAPTER_NAMES.hi,
          te: CHAPTER_NAMES.te,
          ur: CHAPTER_NAMES.ur
        },
        book
      },
      tamil: {
        line1: tamil.line1 || '',
        line2: tamil.line2 || ''
      },
      translations: {
        en: englishData.translations.get(number) || '',
        hi: hindiData.translations.get(number) || '',
        te: teluguData.translations.get(number) || '',
        ur: urduData.translations.get(number) || ''
      }
    };
  });

  return kurals;
}

function main() {
  const rawData = {
    tamil: fs.readFileSync(path.resolve(process.cwd(), RAW_FILES.tamil), 'utf-8'),
    english: fs.readFileSync(path.resolve(process.cwd(), RAW_FILES.english), 'utf-8'),
    hindi: fs.readFileSync(path.resolve(process.cwd(), RAW_FILES.hindi), 'utf-8'),
    telugu: fs.readFileSync(path.resolve(process.cwd(), RAW_FILES.telugu), 'utf-8'),
    urdu: fs.readFileSync(path.resolve(process.cwd(), RAW_FILES.urdu), 'utf-8')
  };

  const kurals = buildKuralData(rawData);

  const outputPath = path.resolve(process.cwd(), OUTPUT_FILE);
  const output = { kurals, chapters: [] };
  fs.writeFileSync(outputPath, JSON.stringify(output, null, 2), 'utf-8');

  console.log(`✅ Successfully processed ${kurals.length} kurals`);
}

main();

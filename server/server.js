const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const kuralsRoutes = require('./routes/kurals');
const searchRoutes = require('./routes/search');
const favoritesRoutes = require('./routes/favorites');
const statsRoutes = require('./routes/stats');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');
const { formatResponse } = require('./utils/helpers');

const app = express();

app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

app.use('/public', express.static(path.join(__dirname, 'public')));

app.get('/api/docs', (req, res) => {
  const docs = {
    endpoints: {
      kurals: {
        all: 'GET /api/kurals?page=1&limit=10',
        byNumber: 'GET /api/kurals/:number',
        random: 'GET /api/kurals/random',
        chapter: 'GET /api/kurals/chapter/:chapterNumber',
        book: 'GET /api/kurals/book/:bookName',
        language: 'GET /api/kurals/language/:lang'
      },
      search: {
        basic: 'GET /api/search?q=keyword&lang=all',
        advanced: 'GET /api/search/advanced?keyword=...&lang=...&book=...&chapter=...'
      },
      favorites: {
        list: 'GET /api/favorites',
        add: 'POST /api/favorites { number: 1 }',
        remove: 'DELETE /api/favorites/:number'
      },
      stats: {
        all: 'GET /api/stats',
        books: 'GET /api/stats/books',
        chapters: 'GET /api/stats/chapters'
      }
    }
  };

  res.json(formatResponse(docs, 'API documentation', true));
});

app.use('/api/kurals', kuralsRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/favorites', favoritesRoutes);
app.use('/api/stats', statsRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Thirukkural API running on port ${PORT}`);
});

const express = require('express');
const { getStatistics, getBookStats, getChapterStats } = require('../controllers/statsController');

const router = express.Router();

router.get('/', getStatistics);
router.get('/books', getBookStats);
router.get('/chapters', getChapterStats);

module.exports = router;

const express = require('express');
const { searchKurals, advancedSearch } = require('../controllers/searchController');

const router = express.Router();

router.get('/', searchKurals);
router.get('/advanced', advancedSearch);

module.exports = router;

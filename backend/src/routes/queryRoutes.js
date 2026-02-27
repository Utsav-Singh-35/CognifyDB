const express = require('express');
const router = express.Router();
const queryController = require('../controllers/queryController');

router.post('/natural', queryController.processNaturalQuery);
router.post('/schema', queryController.getSchema);
router.get('/collections', queryController.listCollections);

module.exports = router;

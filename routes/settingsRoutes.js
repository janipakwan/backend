const express = require('express');
const { protect } = require('../middleware/auth');
const { getSettings, updateSettings, resetAllData } = require('../controllers/settingsController');
const router = express.Router();
router.use(protect);
router.route('/').get(getSettings).put(updateSettings);
router.delete('/reset-data', resetAllData);
module.exports = router;

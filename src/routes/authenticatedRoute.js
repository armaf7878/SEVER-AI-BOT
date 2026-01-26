const express = require('express');
const router = express.Router();
const authenticatedController = require('../app/controllers/authenticatedController');
router.post('/owner', authenticatedController.Owner())

module.exports = router
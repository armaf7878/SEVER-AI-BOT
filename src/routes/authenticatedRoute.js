const express = require('express');
const router = express.Router();
const authenticatedController = require('../app/controllers/authenticatedController');

router.get('/owner', authenticatedController.owner)

module.exports = router
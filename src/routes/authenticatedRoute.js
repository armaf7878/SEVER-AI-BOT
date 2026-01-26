const express = require('express');
const router = express.Router();
const authenticatedController = require('../app/controllers/authenticatedController');
const middleUpload = require('../app/middleware/upload');

router.post('/register', middleUpload.single('image'), authenticatedController.register);
router.post('/login', middleUpload.single('image'), authenticatedController.login);

module.exports = router
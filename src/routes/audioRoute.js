const express = require('express');
const router = express.Router();
const middleUpload = require('../app/middleware/upload');
const audioController = require('../app/controllers/audioController');

router.post('/receive', middleUpload.uploadAudio.single('audio'), audioController.receive);

module.exports = router;


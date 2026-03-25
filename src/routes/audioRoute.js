const express = require('express');
const router = express.Router();
const middleUpload = require('../app/middleware/upload');
const audioController = require('../app/controllers/audioController');
const verifiedAccount = require('../app/middleware/verifyToken');
router.post('/receive', verifiedAccount.verifiedToken, middleUpload.uploadAudio.single('audio'), audioController.receive);

module.exports = router;


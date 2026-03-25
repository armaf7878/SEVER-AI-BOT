const express = require('express');
const router = express.Router();
const middleUpload = require('../app/middleware/upload');
const guardController = require('../app/controllers/guardController');
const verifiedAccount = require('../app/middleware/verifyToken');

router.post('/upload', verifiedAccount.verifiedToken, middleUpload.uploadImage.single('image'), guardController.detect)
router.get('/', guardController.test)

module.exports = router
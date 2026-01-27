const multer = require("multer");

const storage = multer.memoryStorage();

class middleUpload{
  uploadImage = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: 10 * 1024 * 1024 // 10mb
    }
  });

  uploadAudio = multer({
    storage : multer.memoryStorage(),
    limits:{
      fileSize: 10 * 1024 * 1024 //10mb
    },
    fileFilter: (req, file, cb) => {
      if(!file.mimetype.startsWith('audio/')){
        return cb(new Error('Only audio file allowed'));
      }
      cb(null, true);
    }
  });
};


module.exports = new middleUpload();

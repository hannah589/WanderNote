/*
const multer = require('multer');

// Configure Multer
const upload = multer({
  // Set up storage configuration for mutler
  // takes a req, file and callback function
  storage: multer.diskStorage({
    destination: function(req, file, cb) {
      cb(null, './uploads');
    },

    filename: function(req, file, cb) {
      cb(null, file.originalname);
    }
  }),

  // File upload size limit: 5MB
  limits: {
    fileSize: 5 * 1024 * 1024
  },

  // Only allow image files
  fileFilter: (req, file, cb) => {
    const isImage = file.mimetype.startsWith('image/');
    cb(null, isImage);
  }
});

module.exports = upload;
*/
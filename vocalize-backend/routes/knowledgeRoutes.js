const express = require('express');
const router = express.Router();
const multer = require('multer');
const knowledgeController = require('../controllers/knowledgeController');

// Configure file storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');       // files saved in /uploads folder
    },
    filename: (req, file, cb) => {
        const unique = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, unique + '-' + file.originalname);
    }
});

const upload = multer({ storage });

// Routes
router.post('/upload', upload.single('document'), knowledgeController.uploadDocument);
router.get('/', knowledgeController.getAllDocuments);
router.delete('/:id', knowledgeController.deleteDocument);

module.exports = router;

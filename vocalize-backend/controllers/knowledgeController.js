const db = require('../config/db');
const path = require('path');

// Upload a document → saves to KNOWLEDGE_SOURCE table
exports.uploadDocument = async (req, res) => {
    try {
        const { type, client_id, admin_id } = req.body;
        const uploaded_at = new Date();

        const [result] = await db.query(
            `INSERT INTO KNOWLEDGE_SOURCE 
             (type, uploaded_at, client_id, admin_id) 
             VALUES (?, ?, ?, ?)`,
            [type || path.extname(req.file.originalname), uploaded_at, client_id || null, admin_id || null]
        );

        res.status(201).json({
            message: 'Document uploaded successfully',
            source_id: result.insertId,
            filename: req.file.originalname
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Get all documents
exports.getAllDocuments = async (req, res) => {
    try {
        const [rows] = await db.query(
            `SELECT * FROM KNOWLEDGE_SOURCE ORDER BY uploaded_at DESC`
        );
        res.status(200).json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Delete a document
exports.deleteDocument = async (req, res) => {
    try {
        const { id } = req.params;
        await db.query(`DELETE FROM KNOWLEDGE_SOURCE WHERE source_id = ?`, [id]);
        res.status(200).json({ message: 'Document deleted successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// routes/contact.js (CommonJS)
const express = require('express');
const Contact = require('../models/Contact.js');
const { rateLimit } = require('../middleware/auth.js');

const router = express.Router();

// /api/contact - Soumettre une demande
router.post('/', rateLimit(), async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        
        // Validation côté serveur
        if (!name || !email || !subject || !message) {
            return res.status(400).json({ 
                success: false,
                message: 'Tous les champs sont requis.' 
            });
        }

        const contact = new Contact({
            name,
            email, 
            subject,
            message, 
            ipAddress: req.ip,
            userAgent: req.get('User-Agent')
        });

        await contact.save();

        res.status(201).json({ 
            success: true,
            message: 'Votre message a été envoyé avec succès.' 
        });
        
    } catch (error) {
        console.error('Erreur lors de la soumission du formulaire de contact:', error);
        res.status(500).json({ 
            success: false,
            message: 'Erreur serveur. Veuillez réessayer plus tard.' 
        });
    }
});

module.exports = router;
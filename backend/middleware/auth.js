// middleware/auth.js
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';

export const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: 'Accès refusé. Token manquant.' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const admin = await Admin.findById(decoded.id).select('-password');
    
    if (!admin) {
      return res.status(401).json({ message: 'Token invalide.' });
    }

    req.admin = admin;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token invalide.' });
  }
};

export const rateLimit = (windowMs = 15 * 60 * 1000, max = 5) => {
  return (req, res, next) => {
    // Implémentation simple du rate limiting
    const ip = req.ip;
    const now = Date.now();
    
    // Stocker les tentatives en mémoire (pour production, utiliser Redis)
    if (!req.app.locals.rateLimit) {
      req.app.locals.rateLimit = {};
    }
    
    if (!req.app.locals.rateLimit[ip]) {
      req.app.locals.rateLimit[ip] = [];
    }
    
    // Nettoyer les vieilles entrées
    req.app.locals.rateLimit[ip] = req.app.locals.rateLimit[ip].filter(
      time => now - time < windowMs
    );
    
    // Vérifier la limite
    if (req.app.locals.rateLimit[ip].length >= max) {
      return res.status(429).json({ 
        message: 'Trop de tentatives. Réessayez plus tard.' 
      });
    }
    
    req.app.locals.rateLimit[ip].push(now);
    next();
  };
};
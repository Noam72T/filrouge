require('dotenv').config();
const mongoose = require('mongoose');
const Post = require('../models/Post');
const Project = require('../models/Project');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    // Nettoie la base
    await Post.deleteMany({});
    await Project.deleteMany({});
    
    // Crée des posts de test
    await Post.create([
      {
        title: "Bienvenue sur mon portfolio",
        content: "Ceci est mon premier article...",
        excerpt: "Découvrez mon parcours et mes projets",
        slug: "bienvenue-portfolio",
        isPublished: true,
        tags: ["présentation", "développement"]
      },
      {
        title: "Pourquoi j'ai choisi React",
        content: "React offre une grande flexibilité...",
        excerpt: "Mes raisons pour utiliser React dans mes projets",
        slug: "pourquoi-react",
        isPublished: true,
        tags: ["react", "frontend"]
      }
    ]);
    
    console.log('✅ Données de test créées avec succès !');
    process.exit(0);
  } catch (error) {
    console.error('❌ Erreur:', error);
    process.exit(1);
  }
};

seedData();
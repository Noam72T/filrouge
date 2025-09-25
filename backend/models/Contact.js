import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
    name: { 
        type: String,
        required: [true, "Le Nom est requis"], 
        trim: true, 
        maxlength: 100 
    },
    email: { 
        type: String,
        required: [true, "L'Email est requis"], 
        trim: true, maxlength: 100, 
        match: [/.+\@.+\..+/, "Veuillez entrer un email valide"],
        lowercase: true,
      },
    subject: {
        type: String,
        required: [true, "Le Sujet est requis"],
        trim: true,
        maxlength: 200
    },
    message: {
        type: String,
        required: [true, "Le Message est requis"],
        trim: true,
        maxlength: 2000
    }
});

contactSchema.index({ email: 1, createdAt: -1 });
contactSchema.index({ status: 1 });

export default mongoose.model("Contact", contactSchema);

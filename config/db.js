require('dotenv').config();
const mongoose = require('mongoose');

const connectDB = () => {
    mongoose.connect(process.env.MONGO_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    }).then(() => {
        console.log('MongoDB connecté');
    }).catch(err => {
        console.error('Erreur de connexion MongoDB:', err.message);
        process.exit(1);
    });
};

module.exports = connectDB;
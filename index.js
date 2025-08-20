require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./config/db');
const exerciseRoutes = require('./routes/exerciseRouter');

const app = express();

// Connexion DB
connectDB();

// Middlewares
app.use(cors());
app.use(bodyParser.urlencoded({ extended: false })); // Pour form data
app.use(express.static('public'));

// Routes
app.use('/api', exerciseRoutes);

// Page d'accueil
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/views/index.html');
});

const listener = app.listen(process.env.PORT || 3000, () => {
  console.log('Your app is listening on port ' + listener.address().port)
})

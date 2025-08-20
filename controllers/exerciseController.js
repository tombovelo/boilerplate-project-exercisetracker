const User = require('../models/User');

// POST /api/users - Créer un utilisateur (exigence 2, 3)
exports.createUser = async (req, res) => {
  try {
    const { username } = req.body;
    if (!username) {
      return res.status(400).json({ error: 'Username is required' });
    }
    const user = await User.create({ username });
    res.json({
      username: user.username,
      _id: user._id
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET /api/users - Lister tous les utilisateurs (exigence 4, 5, 6)
exports.getAllUsers = async (req, res) => {
  try {
    //lean retourne les objet simple javascript sans le virutial
    const users = await User.find().select('username _id').lean();
    res.json(users); // Retourne un tableau (exigence 5)
  } catch (err) {
    res.status(500).json({error: err.message});
  }
};

// POST /api/users/:_id/exercises - Ajouter un exercice (exigence 7, 8)
exports.addExercise = async (req, res) => {
  try {
    
    const { _id } = req.params;
    const { description, duration, date } = req.body;

    // Validation (exigence 7)
    if (!description || !duration) {
      return res.status(400).json({ error: 'Description and duration are required' });
    }

    const user = await User.findByIdAndUpdate(
      _id,
      {
        $push: {
          log: {
            description,
            duration: parseInt(duration),
            date: date ? new Date(date) : new Date() // Date actuelle si non fournie
          }
        }
      },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const latestExercise = user.log[user.log.length - 1];

    // Réponse avec l'objet user + exercice (exigence 8)
    res.json({
      username: user.username,
      description: latestExercise.description,
      duration: latestExercise.duration,
      date: latestExercise.date, // Format string (exigence 15)
      _id: user._id
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET /api/users/:_id/logs - Récupérer le log (exigence 9-16)
exports.getUserLog = async (req, res) => {
  try {
    
    const { _id } = req.params;
    const { from, to, limit } = req.query;

    const user = await User.findById(_id);
    
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    let log = user.log;

    // Filtrage par date (exigence 16)
    if (from) {
      const fromDate = new Date(from);
      log = log.filter(ex => new Date(ex.date) >= fromDate);
    }

    if (to) {
      const toDate = new Date(to);
      log = log.filter(ex => new Date(ex.date) <= toDate);
    }

    // Limite (exigence 16)
    if (limit) {
      log = log.slice(0, parseInt(limit));
    }

    // Formatage de la réponse (exigence 9-15)
    const response = {
      username: user.username,
      count: user.count, // Virtual property (exigence 10)
      _id: user._id,
      log: log.map(ex => ({
        description: ex.description, // String (exigence 13)
        duration: ex.duration,       // Number (exigence 14)
        date: ex.date                // String format dateString (exigence 15)
      }))
    };

    // Ajout des paramètres de filtrage dans la réponse si utilisés
    if (from) response.from = new Date(from).toDateString();
    if (to) response.to = new Date(to).toDateString();
    if (limit) response.limit = parseInt(limit);

    res.json(response);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
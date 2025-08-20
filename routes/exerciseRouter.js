const express = require('express');
const router = express.Router();
const {createUser, addExercise, getUserLog, getAllUsers} = require('../controllers/exerciseController');

// POST /api/users - Créer un utilisateur (exigence 2)
router.post('/users', createUser);

// GET /api/users - Lister tous les utilisateurs (exigence 4)
router.get('/users', getAllUsers);

// POST /api/users/:_id/exercises - Ajouter un exercice (exigence 7)
router.post('/users/:_id/exercises', addExercise);

// GET /api/users/:_id/logs - Récupérer le log (exigence 9)
router.get('/users/:_id/logs', getUserLog);

module.exports = router;
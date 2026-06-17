const { Router } = require('express');

const { getPets, addPets, updatePets, deletePet, getPetsById} = require('../controllers/petsController');
const { verificaJWT, verificaAdmin } = require('../controllers/segurancaController');

const rotasPets = new Router();

rotasPets.route('/pets')
   .get(getPets)
   .post(verificaJWT, verificaAdmin, addPets)
   .put(verificaJWT, verificaAdmin, updatePets);

rotasPets.route('/pets/:id')
   .get(getPetsById)
   .delete(verificaJWT, verificaAdmin, deletePet);

module.exports = { rotasPets };
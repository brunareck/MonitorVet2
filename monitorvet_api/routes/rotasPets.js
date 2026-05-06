const { Router } = require('express');

const { getPets, addPets, updatePets, deletePet, getPetsById} = require('../controllers/petsController');

const rotasPets = new Router();

rotasPets.route('/pets')
   .get(getPets)
   .post(addPets)
   .put(updatePets);

rotasPets.route('/pets/:id')
   .get(getPetsById)
   .delete(deletePet);

module.exports = { rotasPets };
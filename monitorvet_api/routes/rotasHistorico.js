const { Router } = require('express');

const { getHistorico, addHistorico, updateHistorico, deleteHistorico, getHistoricoById} = require('../controllers/historicoController');

const rotasHistorico = new Router();

rotasHistorico.route('/historico')
   .get(getHistorico)
   .post(addHistorico)
   .put(updateHistorico);

rotasHistorico.route('/historico/:id')
   .get(getHistoricoById)
   .delete(deleteHistorico);

module.exports = { rotasHistorico };
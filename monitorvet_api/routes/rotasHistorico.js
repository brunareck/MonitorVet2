const { Router } = require('express');

const { getHistorico, addHistorico, updateHistorico, deleteHistorico, getHistoricoById} = require('../controllers/historicoController');

const { verificaJWT, verificaAdmin } = require('../controllers/segurancaController');

const rotasHistorico = new Router();

rotasHistorico.route('/historico')
   .get(verificaJWT, getHistorico)
   .post(verificaJWT, addHistorico)
   .put(verificaJWT, updateHistorico);

rotasHistorico.route('/historico/:id')
   .get(verificaJWT, getHistoricoById)
   .delete(verificaJWT, verificaAdmin, deleteHistorico);

module.exports = { rotasHistorico };
const { Router } = require('express');

const { rotasPets } = require('./rotasPets');
const { rotasMedicamentos } = require('./rotasMedicamentos');
const { rotasHistorico } = require('./rotasHistorico');
const { login, verificaJWT, cadastrarUsuario, getUsuario, atualizarUsuario } = require('../controllers/segurancaController');


const rotas = new Router();

rotas.use(rotasPets);
rotas.use(rotasMedicamentos);
rotas.use(rotasHistorico);
rotas.route('/login').post(login);
rotas.route('/cadastrar').post(cadastrarUsuario);
rotas.route('/usuario').get(verificaJWT, getUsuario);
rotas.route('/usuario').put(verificaJWT, atualizarUsuario);


module.exports = rotas;
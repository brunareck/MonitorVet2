const { Router } = require('express');

const { rotasPets } = require('./rotasPets');
const { rotasMedicamentos } = require('./rotasMedicamentos');
const { rotasHistorico } = require('./rotasHistorico');

const rotas = new Router();

rotas.use(rotasPets);
rotas.use(rotasMedicamentos);
rotas.use(rotasHistorico);

module.exports = rotas;
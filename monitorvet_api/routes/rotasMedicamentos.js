const { Router } = require('express');

const { getMedicamentos, addMedicamento, updateMedicamento, deleteMedicamento, getMedicamentoById} = require('../controllers/medicamentosController');
const { verificaJWT, verificaAdmin } = require('../controllers/segurancaController');

const rotasMedicamentos = new Router();

rotasMedicamentos.route('/medicamentos')
   .get(getMedicamentos)
   .post(verificaJWT, verificaAdmin, addMedicamento)
   .put(verificaJWT, verificaAdmin, updateMedicamento);

rotasMedicamentos.route('/medicamentos/:id')
   .get(getMedicamentoById)
   .delete(verificaJWT, verificaAdmin, deleteMedicamento);

module.exports = { rotasMedicamentos };
const { Router } = require('express');

const { getMedicamentos, addMedicamento, updateMedicamento, deleteMedicamento, getMedicamentoById} = require('../controllers/medicamentosController');

const rotasMedicamentos = new Router();

rotasMedicamentos.route('/medicamentos')
   .get(getMedicamentos)
   .post(addMedicamento)
   .put(updateMedicamento);

rotasMedicamentos.route('/medicamentos/:id')
   .get(getMedicamentoById)
   .delete(deleteMedicamento);

module.exports = { rotasMedicamentos };
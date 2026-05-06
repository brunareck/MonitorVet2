const { getMedicamentosDB, addMedicamentoDB, updateMedicamentoDB, deleteMedicamentoDB, getMedicamentoByIdDB } = require('../usecases/medicamentosUseCases')

const getMedicamentos = async (request, response) => {
    await getMedicamentosDB()
        .then(data => response.status(200).json(data))
        .catch(err => response.status(400).json({
            status: 'error',
            message: 'Erro ao consultar os medicamentos: ' + err
        }));
}

const addMedicamento = async (request, response) => {
    await addMedicamentoDB(request.body)
        .then(data => response.status(201).json({status: "success", message: "Medicamento adicionado com sucesso!", objeto: data}))
        .catch(err => response.status(400).json({
            status: 'error',
            message: 'Erro ao adicionar o medicamento: ' + err
        }));
}


const updateMedicamento = async (request, response) => {
    await updateMedicamentoDB(request.body)
        .then(data => response.status(200).json({status: "success", message: "Medicamento atualizado com sucesso!", objeto: data}))
        .catch(err => response.status(400).json({
            status: 'error',
            message: 'Erro ao atualizar o medicamento: ' + err
        }));
}

const deleteMedicamento = async (request, response) => {
    const { id } = request.params;
    await deleteMedicamentoDB(id)
        .then(message => response.status(200).json({status: "success", message}))
        .catch(err => response.status(400).json({
            status: 'error',
            message: 'Erro ao deletar o medicamento: ' + err
        }));
}

const getMedicamentoById = async (request, response) => {
    await getMedicamentoByIdDB(parseInt(request.params.id))
        .then(data => response.status(200).json({data}))
        .catch(err => response.status(400).json({
            status: 'error',
            message: 'Erro ao buscar o medicamento: ' + err
        }));
}

module.exports = {
    getMedicamentos,
    addMedicamento,
    updateMedicamento,
    deleteMedicamento,
    getMedicamentoById
}
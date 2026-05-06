const { getHistoricoDB, addHistoricoDB, updateHistoricoDB, deleteHistoricoDB, getHistoricoByIdDB } = require('../usecases/historicoUseCases')

const getHistorico = async (request, response) => {
    await getHistoricoDB()
        .then(data => response.status(200).json(data))
        .catch(err => response.status(400).json({
            status: 'error',
            message: 'Erro ao consultar o histórico: ' + err
        }));
}

const addHistorico = async (request, response) => {
    await addHistoricoDB(request.body)
        .then(data => response.status(201).json({status: "success", message: "Histórico adicionado com sucesso!", objeto: data}))
        .catch(err => response.status(400).json({
            status: 'error',
            message: 'Erro ao adicionar o histórico: ' + err
        }));
}


const updateHistorico = async (request, response) => {
    await updateHistoricoDB(request.body)
        .then(data => response.status(200).json({status: "success", message: "Histórico atualizado com sucesso!", objeto: data}))
        .catch(err => response.status(400).json({
            status: 'error',
            message: 'Erro ao atualizar o histórico: ' + err
        }));
}

const deleteHistorico = async (request, response) => {
    const { id } = request.params;
    await deleteHistoricoDB(id)
        .then(message => response.status(200).json({status: "success", message}))
        .catch(err => response.status(400).json({
            status: 'error',
            message: 'Erro ao deletar o histórico: ' + err
        }));
}

const getHistoricoById = async (request, response) => {
    await getHistoricoByIdDB(parseInt(request.params.id))
        .then(data => response.status(200).json({data}))
        .catch(err => response.status(400).json({
            status: 'error',
            message: 'Erro ao buscar o histórico: ' + err
        }));
}

module.exports = {
    getHistorico,
    addHistorico,
    updateHistorico,
    deleteHistorico,
    getHistoricoById
}
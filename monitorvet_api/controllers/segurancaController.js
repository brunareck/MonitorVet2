const {
    autenticaUsuarioDB,
    cadastrarUsuarioDB,
    atualizarUsuarioDB,
    getUsuarioDB
} = require('../usecases/segurancaUseCases');

require("dotenv-safe").config();

const jwt = require('jsonwebtoken');

const login = async (request, response) => {
    await autenticaUsuarioDB(request.body)
        .then(usuario => {

            const token = jwt.sign(
                { usuario },
                process.env.SECRET,
                { expiresIn: 600 }
            );

            return response.json({
                auth: true,
                token: token
            });

        })
        .catch(err =>
            response.status(401).json({
                auth: false,
                message: err
            })
        );
};

const cadastrarUsuario = async (request, response) => {
    try {

        const resultado =
            await cadastrarUsuarioDB(request.body);

        response.status(201).json({
            status: "success",
            message: "Usuário cadastrado com sucesso",
            objeto: resultado
        });

    } catch (err) {

        response.status(500).json({
            status: "error",
            message: err
        });

    }
};

const getUsuario = async (request, response) => {
    try {

        const usuario = await getUsuarioDB(
            request.usuario.email
        );

        response.json(usuario);

    } catch (err) {

        response.status(400).json({
            status: "error",
            message: err
        });

    }
};

const atualizarUsuario = async (request, response) => {
    try {

        const usuario = await atualizarUsuarioDB(
            request.usuario.email,
            request.body
        );

        response.json({
            status: "success",
            message: "Usuário atualizado com sucesso",
            objeto: usuario
        });

    } catch (err) {

        response.status(400).json({
            status: "error",
            message: err
        });

    }
};

function verificaJWT(request, response, next) {

    const token =
        request.headers['authorization'];

    if (!token) {
        return response.status(401).json({
            auth: false,
            message: 'Nenhum token recebido.'
        });
    }
    jwt.verify(
        token,
        process.env.SECRET,
        function (err, decoded) {

            if (err) {
                return response.status(401).json({
                    auth: false,
                    message: 'Erro ao autenticar o token.'
                });
            }

            request.usuario =
                decoded.usuario;

            next();
        }
    );
}
function verificaAdmin(
    request,
    response,
    next
) {

    if (request.usuario.tipo !== "A") {
        return response.status(403).json({
            auth: false,
            message: "Acesso permitido apenas para administradores."
        });
    }

    next();
}


module.exports = {
    login,
    verificaJWT,
    verificaAdmin,
    cadastrarUsuario,
    getUsuario,
    atualizarUsuario
};
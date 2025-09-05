import buscarClientes from '../services/serviceClientes/buscarClientes.js';
import adicionarClientes from '../services/serviceClientes/adicionarClientes.js';
import alterarClientes from '../services/serviceClientes/alterarClientes.js';
import deletarClientes from '../services/serviceClientes/deletarClientes.js';

class ControllerClientes {
    async buscarTodos(req, res) {
        try {
            const todos = await buscarClientes.buscarTodos();
            if (!todos) return res.status(404).json({
                message: "Clientes n�o encontrados"
            })

            return res.json(todos)
        } catch (error) {
            console.log('Erro no controller clientes buscar todos', error)
            return res.status(500).json({
                message: "Erro interno ao buscar todos clientes controller",
                error: error.message
            })
        }
    }

    async buscarPorId(req, res) {
        try {
            const { id } = req.params;

            const clientes = await buscarClientes.buscarPorId(id);
            if (!clientes) return res.status(404).json({
                message: "Clientes n�o encontrado(a)"
            })

            return res.json(clientes)
        } catch (error) {
            console.log('Erro no controller clientes buscar', error)
            return res.status(500).json({
                message: "Erro interno ao buscar por id de clientes",
                error: error.message
            })
        }
    }

    async adicionarNovo(req, res) {
        try {
            const adicionarBody = req.body;

            const retornoAdicionar = await adicionarClientes.adicionar(adicionarBody);
            if (!retornoAdicionar) throw new Error('N�o foi poss�vel adicionar o(a) clientes')

            return res.status(201).json(retornoAdicionar)
        } catch (error) {
            console.log('Erro no controller clientes adicionar', error)
            return res.status(500).json({
                message: 'Erro interno ao adicionar novo(a) clientes.',
                error: error.message
            })
        }
    }

    async alterar(req, res) {
        try {
            const alterarBody = req.body;

            const retornoEdicao = await alterarClientes.alterar(alterarBody);
            if (!retornoEdicao) throw new Error('N�o foi poss�vel adicionar o(a) clientes')

            return res.json(retornoEdicao)
        } catch (error) {
            console.log('Erro no controller clientes alterar', error)
            return res.status(500).json({
                message: 'Erro interno ao alterar clientes.',
                error: error.message
            })
        }
    }

    async deletar(req, res) {
        try {
            const { id } = req.params;

            const exclusaoRetorno = await deletarClientes.deletar(id);
            if (!exclusaoRetorno) throw new Error('N�o foi poss�vel deletar o(a) clientes')

            return res.json(exclusaoRetorno)
        } catch (error) {
            console.log('Erro no controller clientes deletar', error)
            return res.status(500).json({
                message: 'Erro interno ao deletar clientes.',
                error: error.message
            })
        }
    }
}

export default new ControllerClientes();

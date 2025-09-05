import buscarPagamentos from '../services/servicePagamentos/buscarPagamentos.js';
import adicionarPagamentos from '../services/servicePagamentos/adicionarPagamentos.js';
import alterarPagamentos from '../services/servicePagamentos/alterarPagamentos.js';
import deletarPagamentos from '../services/servicePagamentos/deletarPagamentos.js';

class ControllerPagamentos {
    async buscarTodos(req, res) {
        try {
            const todos = await buscarPagamentos.buscarTodos();
            if (!todos) return res.status(404).json({
                message: "Pagamentos não encontrados"
            })

            return res.json(todos)
        } catch (error) {
            console.log('Erro no controller pagamentos buscar todos', error)
            return res.status(500).json({
                message: "Erro interno ao buscar todos pagamentos controller",
                error: error.message
            })
        }
    }

    async buscarPorId(req, res) {
        try {
            const { id } = req.params;

            const pagamentos = await buscarPagamentos.buscarPorId(id);
            if (!pagamentos) return res.status(404).json({
                message: "Pagamentos não encontrado(a)"
            })

            return res.json(pagamentos)
        } catch (error) {
            console.log('Erro no controller pagamentos buscar', error)
            return res.status(500).json({
                message: "Erro interno ao buscar por id de pagamentos",
                error: error.message
            })
        }
    }

    async adicionarNovo(req, res) {
        try {
            const adicionarBody = req.body;

            const retornoAdicionar = await adicionarPagamentos.adicionar(adicionarBody);
            if (!retornoAdicionar) throw new Error('Não foi possível adicionar o(a) pagamentos')

            return res.status(201).json(retornoAdicionar)
        } catch (error) {
            console.log('Erro no controller pagamentos adicionar', error)
            return res.status(500).json({
                message: 'Erro interno ao adicionar novo(a) pagamentos.',
                error: error.message
            })
        }
    }

    async alterar(req, res) {
        try {
            const alterarBody = req.body;

            const retornoEdicao = await alterarPagamentos.alterar(alterarBody);
            if (!retornoEdicao) throw new Error('Não foi possível adicionar o(a) pagamentos')

            return res.json(retornoEdicao)
        } catch (error) {
            console.log('Erro no controller pagamentos alterar', error)
            return res.status(500).json({
                message: 'Erro interno ao alterar pagamentos.',
                error: error.message
            })
        }
    }

    async deletar(req, res) {
        try {
            const { id } = req.params;

            const exclusaoRetorno = await deletarPagamentos.deletar(id);
            if (!exclusaoRetorno) throw new Error('Não foi possível deletar o(a) pagamentos')

            return res.json(exclusaoRetorno)
        } catch (error) {
            console.log('Erro no controller pagamentos deletar', error)
            return res.status(500).json({
                message: 'Erro interno ao deletar pagamentos.',
                error: error.message
            })
        }
    }
}

export default new ControllerPagamentos();

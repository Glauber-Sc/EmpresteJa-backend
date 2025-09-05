import buscarEmprestimos from '../services/serviceEmprestimos/buscarEmprestimos.js';
import adicionarEmprestimos from '../services/serviceEmprestimos/adicionarEmprestimos.js';
import alterarEmprestimos from '../services/serviceEmprestimos/alterarEmprestimos.js';
import deletarEmprestimos from '../services/serviceEmprestimos/deletarEmprestimos.js';

class ControllerEmprestimos {
    async buscarTodos(req, res) {
        try {
            const todos = await buscarEmprestimos.buscarTodos();
            if (!todos) return res.status(404).json({
                message: "Emprestimos não encontrados"
            })

            return res.json(todos)
        } catch (error) {
            console.log('Erro no controller emprestimos buscar todos', error)
            return res.status(500).json({
                message: "Erro interno ao buscar todos emprestimos controller",
                error: error.message
            })
        }
    }

    async buscarPorId(req, res) {
        try {
            const { id } = req.params;

            const emprestimos = await buscarEmprestimos.buscarPorId(id);
            if (!emprestimos) return res.status(404).json({
                message: "Emprestimos não encontrado(a)"
            })

            return res.json(emprestimos)
        } catch (error) {
            console.log('Erro no controller emprestimos buscar', error)
            return res.status(500).json({
                message: "Erro interno ao buscar por id de emprestimos",
                error: error.message
            })
        }
    }

    async adicionarNovo(req, res) {
        try {
            const adicionarBody = req.body;

            const retornoAdicionar = await adicionarEmprestimos.adicionar(adicionarBody);
            if (!retornoAdicionar) throw new Error('Não foi possível adicionar o(a) emprestimos')

            return res.status(201).json(retornoAdicionar)
        } catch (error) {
            console.log('Erro no controller emprestimos adicionar', error)
            return res.status(500).json({
                message: 'Erro interno ao adicionar novo(a) emprestimos.',
                error: error.message
            })
        }
    }

    async alterar(req, res) {
        try {
            const alterarBody = req.body;

            const retornoEdicao = await alterarEmprestimos.alterar(alterarBody);
            if (!retornoEdicao) throw new Error('Não foi possível adicionar o(a) emprestimos')

            return res.json(retornoEdicao)
        } catch (error) {
            console.log('Erro no controller emprestimos alterar', error)
            return res.status(500).json({
                message: 'Erro interno ao alterar emprestimos.',
                error: error.message
            })
        }
    }

    async deletar(req, res) {
        try {
            const { id } = req.params;

            const exclusaoRetorno = await deletarEmprestimos.deletar(id);
            if (!exclusaoRetorno) throw new Error('Não foi possível deletar o(a) emprestimos')

            return res.json(exclusaoRetorno)
        } catch (error) {
            console.log('Erro no controller emprestimos deletar', error)
            return res.status(500).json({
                message: 'Erro interno ao deletar emprestimos.',
                error: error.message
            })
        }
    }
}

export default new ControllerEmprestimos();

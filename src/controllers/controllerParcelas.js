import buscarParcelas from '../services/serviceParcelas/buscarParcelas.js';
import adicionarParcelas from '../services/serviceParcelas/adicionarParcelas.js';
import alterarParcelas from '../services/serviceParcelas/alterarParcelas.js';
import deletarParcelas from '../services/serviceParcelas/deletarParcelas.js';

class ControllerParcelas {
    async buscarTodos(req, res) {
        try {
            const todos = await buscarParcelas.buscarTodos();
            if (!todos) return res.status(404).json({
                message: "Parcelas n�o encontrados"
            })

            return res.json(todos)
        } catch (error) {
            console.log('Erro no controller parcelas buscar todos', error)
            return res.status(500).json({
                message: "Erro interno ao buscar todos parcelas controller",
                error: error.message
            })
        }
    }

    async buscarPorId(req, res) {
        try {
            const { id } = req.params;

            const parcelas = await buscarParcelas.buscarPorId(id);
            if (!parcelas) return res.status(404).json({
                message: "Parcelas n�o encontrado(a)"
            })

            return res.json(parcelas)
        } catch (error) {
            console.log('Erro no controller parcelas buscar', error)
            return res.status(500).json({
                message: "Erro interno ao buscar por id de parcelas",
                error: error.message
            })
        }
    }

    async adicionarNovo(req, res) {
        try {
            const adicionarBody = req.body;

            const retornoAdicionar = await adicionarParcelas.adicionar(adicionarBody);
            if (!retornoAdicionar || retornoAdicionar.length === 0) {
                return res.status(400).json({ message: 'Nenhuma parcela foi adicionada.' });
            }

            return res.status(201).json(retornoAdicionar);

        } catch (error) {
            console.log('Erro no controller parcelas adicionar', error)
            return res.status(500).json({
                message: 'Erro interno ao adicionar novo(a) parcelas.',
                error: error.message
            })
        }
    }

    async alterar(req, res) {
        try {
            const alterarBody = req.body;

            const retornoEdicao = await alterarParcelas.alterar(alterarBody);
            if (!retornoEdicao) throw new Error('N�o foi poss�vel adicionar o(a) parcelas')

            return res.json(retornoEdicao)
        } catch (error) {
            console.log('Erro no controller parcelas alterar', error)
            return res.status(500).json({
                message: 'Erro interno ao alterar parcelas.',
                error: error.message
            })
        }
    }

    async deletar(req, res) {
        try {
            const { id } = req.params;

            const exclusaoRetorno = await deletarParcelas.deletar(id);
            if (!exclusaoRetorno) throw new Error('N�o foi poss�vel deletar o(a) parcelas')

            return res.json(exclusaoRetorno)
        } catch (error) {
            console.log('Erro no controller parcelas deletar', error)
            return res.status(500).json({
                message: 'Erro interno ao deletar parcelas.',
                error: error.message
            })
        }
    }
}

export default new ControllerParcelas();

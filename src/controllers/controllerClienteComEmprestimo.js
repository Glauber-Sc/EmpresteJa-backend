
import adicionarClienteComEmprestimo from "../services/serviceClienteComEmprestimo/adicionarClienteComEmprestimo.js";
import buscarClienteComEmprestimo from "../services/serviceClienteComEmprestimo/buscarClienteComEmprestimo.js";


class ControllerClienteComEmprestimo {

    async adicionarNovo(req, res) {
        try {
            const adicionarBody = req.body;

            const retornoAdicionar = await adicionarClienteComEmprestimo.adicionar(adicionarBody);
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

    async buscarTodos(req, res) {
        try {
            const todos = await buscarClienteComEmprestimo.buscarTodos();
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

}

export default new ControllerClienteComEmprestimo();

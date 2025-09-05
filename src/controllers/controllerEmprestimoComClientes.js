import adicionarEmprestimoComCliente from "../services/serviceEmprestimoComCliente/adicionarEmprestimoComCliente.js";

class ControllerEmprestimoComClientes {
    async adicionarNovo(req, res) {
        try {
            const body = req.body;

            // Aqui você já recebe: cliente_id, valor_capital, juros_percentual, qtd_parcelas, periodicidade_id
            const novoEmprestimo = await adicionarEmprestimoComCliente.adicionar(body);

            return res.status(201).json(novoEmprestimo);
        } catch (error) {
            console.error('Erro ao criar novo empréstimo para cliente:', error);
            return res.status(400).json({
                message: 'Erro ao criar novo empréstimo para cliente.',
                error: error.message
            });
        }
    }
}

export default new ControllerEmprestimoComClientes();

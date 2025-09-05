import painelPagamento from "../services/servicePainelPagamento/painelPagamento.js";

class ControllerPainelPagamento {

    async pagar(req, res) {
        try {
            const { emprestimo_id, valor_pago } = req.body;
            const resultado = await painelPagamento.pagar({ emprestimo_id, valor_pago });
            return res.status(200).json(resultado);
        } catch (error) {
            console.error('Erro ao efetuar pagamento :', error);
            return res.status(500).json({ message: 'Erro ao efetuar pagamento', error: error.message });
        }
    }


    async listarPagamentos(req, res) {
        try {
            const rows = await painelPagamento.buscarPagamentos();
            return res.status(200).json(rows);
        } catch (error) {
            console.error('Erro ao listar pagamentos:', error);
            return res.status(500).json({ message: 'Erro ao listar pagamentos', error: error.message });
        }
    }


    async buscarTodos(req, res) {
        try {
            const todos = await painelPagamento.buscarTodos();
            if (!todos) return res.status(404).json({
                message: "Pagamentos n�o encontrados"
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

            const cliente = await painelPagamento.buscarPorId(id);

            if (!cliente) {
                return res.status(404).json({ message: 'Cliente não encontrado' });
            }

            return res.status(200).json(cliente);
        } catch (error) {
            console.error('Erro ao buscar cliente por ID:', error);
            return res.status(500).json({
                message: 'Erro ao buscar cliente por ID',
                error: error.message
            });
        }
    }



    async historicoDiario(req, res) {
        try {
            const { emprestimo_id } = req.params;

            const resultado = await painelPagamento.buscarPagamentosPorDia(emprestimo_id);

            if (!resultado || resultado.length === 0) {
                return res.status(404).json({ message: 'Nenhum pagamento encontrado para este empréstimo.' });
            }

            return res.status(200).json(resultado);
        } catch (error) {
            console.error('Erro ao buscar histórico diário:', error);
            return res.status(500).json({ message: 'Erro ao buscar histórico diário', error: error.message });
        }
    }

}

export default new ControllerPainelPagamento();

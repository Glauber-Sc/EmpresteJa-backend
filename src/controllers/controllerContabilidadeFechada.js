import buscarContabilidadeFechada from '../services/serviceContabilidadeFechada/buscarContabilidadeFechada.js';
import adicionarContabilidadeFechada from '../services/serviceContabilidadeFechada/adicionarContabilidadeFechada.js';
import alterarContabilidadeFechada from '../services/serviceContabilidadeFechada/alterarContabilidadeFechada.js';
import deletarContabilidadeFechada from '../services/serviceContabilidadeFechada/deletarContabilidadeFechada.js';

class ControllerContabilidadeFechada {
    async buscarTodos(req, res) {
        try {
            const todos = await buscarContabilidadeFechada.buscarTodos();
            if (!todos) return res.status(404).json({
                message: "Contabilidade_fechada n�o encontrados"
            })

            return res.json(todos)
        } catch (error) {
            console.log('Erro no controller contabilidade_fechada buscar todos', error)
            return res.status(500).json({
                message: "Erro interno ao buscar todos contabilidade_fechada controller",
                error: error.message
            })
        }
    }

    async buscarPorId(req, res) {
        try {
            const { data } = req.params;

            const contabilidade_fechada = await buscarContabilidadeFechada.buscarPorId(data);
            if (!contabilidade_fechada) return res.status(404).json({
                message: "Contabilidade_fechada n�o encontrado(a)"
            })

            return res.json(contabilidade_fechada)
        } catch (error) {
            console.log('Erro no controller contabilidade_fechada buscar', error)
            return res.status(500).json({
                message: "Erro interno ao buscar por id de contabilidade_fechada",
                error: error.message
            })
        }
    }

    async adicionarNovo(req, res) {
        try {
            const adicionarBody = req.body;

            const retornoAdicionar = await adicionarContabilidadeFechada.adicionar(adicionarBody);
            if (!retornoAdicionar) throw new Error('N�o foi poss�vel adicionar o(a) contabilidade_fechada')

            return res.status(201).json(retornoAdicionar)
        } catch (error) {
            console.log('Erro no controller contabilidade_fechada adicionar', error)
            return res.status(500).json({
                message: 'Erro interno ao adicionar novo(a) contabilidade_fechada.',
                error: error.message
            })
        }
    }

    async alterar(req, res) {
        try {
            const alterarBody = req.body;

            const retornoEdicao = await alterarContabilidadeFechada.alterar(alterarBody);
            if (!retornoEdicao) throw new Error('N�o foi poss�vel adicionar o(a) contabilidade_fechada')

            return res.json(retornoEdicao)
        } catch (error) {
            console.log('Erro no controller contabilidade_fechada alterar', error)
            return res.status(500).json({
                message: 'Erro interno ao alterar contabilidade_fechada.',
                error: error.message
            })
        }
    }

    async deletar(req, res) {
        try {
            const { data } = req.params;

            const exclusaoRetorno = await deletarContabilidadeFechada.deletar(data);
            if (!exclusaoRetorno) throw new Error('N�o foi poss�vel deletar o(a) contabilidade_fechada')

            return res.json(exclusaoRetorno)
        } catch (error) {
            console.log('Erro no controller contabilidade_fechada deletar', error)
            return res.status(500).json({
                message: 'Erro interno ao deletar contabilidade_fechada.',
                error: error.message
            })
        }
    }



    async fecharHoje(req, res) {
        try {
            const agora = new Date();
            const yyyy = agora.getFullYear();
            const mm = String(agora.getMonth() + 1).padStart(2, '0');
            const dd = String(agora.getDate()).padStart(2, '0');
            const dataHoje = `${yyyy}-${mm}-${dd}`;

            const existente = await buscarContabilidadeFechada.buscarPorId(dataHoje);

            if (!existente) {
                // cria já como fechado
                const novo = await adicionarContabilidadeFechada.adicionar({
                    data: dataHoje,
                    foi_fechada: true,
                    fechado_em: agora
                });
                return res.status(201).json(novo);
            } else {
                // atualiza como fechado agora
                const atualizado = await alterarContabilidadeFechada.alterar({
                    data: dataHoje,
                    foi_fechada: true,
                    fechado_em: agora
                });
                return res.json(atualizado);
            }
        } catch (error) {
            console.log('Erro no controller contabilidade_fechada fecharHoje', error);
            return res.status(500).json({
                message: 'Erro interno ao finalizar (fechar hoje).',
                error: error.message
            });
        }
    }
}

export default new ControllerContabilidadeFechada();

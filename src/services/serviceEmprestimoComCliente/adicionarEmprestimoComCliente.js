import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';
import adicionarEmprestimos from '../serviceEmprestimos/adicionarEmprestimos.js';
import adicionarParcelas from '../serviceParcelas/adicionarParcelas.js';
import { calcularEmprestimo } from '../../utils/calcularEmprestimo.js';
import { formatarData } from '../../utils/formatarData.js';
import { QueryTypes } from 'sequelize';

class AdicionarEmprestimoComCliente {
    async adicionar(body) {
        const transaction = await clienteDB_empresteja.transaction();

        try {
            const cliente_id = body.cliente_id;

            // Verifica se cliente existe antes de tudo
            const [cliente] = await clienteDB_empresteja.query(
                `SELECT id FROM clientes WHERE id = $1`,
                {
                    bind: [cliente_id],
                    type: QueryTypes.SELECT
                }
            );

            if (!cliente) {
                throw new Error(`Cliente com ID ${cliente_id} não encontrado.`);
            }


            // Verifica se cliente tem algum empréstimo com valor pendente
            const [resultado] = await clienteDB_empresteja.query(
                `
        SELECT COUNT(*) AS emprestimos_abertos
        FROM emprestimos e
        WHERE e.cliente_id = $1
        AND (
          SELECT COALESCE(SUM(p.valor_pago), 0)
          FROM pagamentos p
          WHERE p.emprestimo_id = e.id
        ) < (e.valor_parcela * e.qtd_parcelas)
        `,
                {
                    bind: [cliente_id],
                    type: QueryTypes.SELECT
                }
            );

            if (parseInt(resultado.emprestimos_abertos) > 0) {
                throw new Error('Cliente ainda possui empréstimos em aberto.');
            }

            // Cálculo dos valores
            const { valor_parcela, valor_total_com_juros } = calcularEmprestimo({
                valor_capital: body.valor_capital,
                juros_percentual: body.juros_percentual,
                qtd_parcelas: body.qtd_parcelas
            });

            const hoje = new Date();
            hoje.setHours(0, 0, 0, 0);
            const periodicidade = body.periodicidade_id;

            // Calcular data_final com base na quantidade de parcelas
            let vencimento = new Date(hoje);

            if (periodicidade === 1) vencimento.setDate(vencimento.getDate() + 1);
            else if (periodicidade === 2) vencimento.setDate(vencimento.getDate() + 6);
            else if (periodicidade === 3) vencimento.setMonth(vencimento.getMonth() + 1);
            else throw new Error('Periodicidade inválida');

            for (let i = 2; i <= body.qtd_parcelas; i++) {
                if (periodicidade === 1) vencimento.setDate(vencimento.getDate() + 1);
                else if (periodicidade === 2) vencimento.setDate(vencimento.getDate() + 6);
                else if (periodicidade === 3) vencimento.setMonth(vencimento.getMonth() + 1);
            }

            const data_inicio = formatarData(hoje);
            const data_final = formatarData(vencimento);

            // Criar empréstimo
            const emprestimoBody = {
                cliente_id,
                valor_capital: body.valor_capital,
                valor_parcela,
                qtd_parcelas: body.qtd_parcelas,
                data_inicio,
                data_final,
                periodicidade_id: body.periodicidade_id,
                juros_percentual: body.juros_percentual,
                valor_total_com_juros
            };

            const emprestimoCriado = await adicionarEmprestimos.adicionar(emprestimoBody, transaction);
            const emprestimo_id = emprestimoCriado?.id || emprestimoCriado?.[0]?.id;

            if (!emprestimo_id) throw new Error('ID do empréstimo não encontrado.');

            // Criar parcelas
            const parcelas = [];
            let vencimentoParcela = new Date(hoje);

            if (periodicidade === 1) vencimentoParcela.setDate(vencimentoParcela.getDate() + 1);
            else if (periodicidade === 2) vencimentoParcela.setDate(vencimentoParcela.getDate() + 6);
            else if (periodicidade === 3) vencimentoParcela.setMonth(vencimentoParcela.getMonth() + 1);

            for (let i = 1; i <= body.qtd_parcelas; i++) {
                const vencimentoFormatado = formatarData(vencimentoParcela);

                const parcelaCriada = await adicionarParcelas.adicionar({
                    emprestimo_id,
                    numero_parcela: i,
                    valor_parcela,
                    vencimento: vencimentoFormatado,
                    data_pagamento: null
                }, transaction);

                parcelas.push(parcelaCriada);

                if (periodicidade === 1) vencimentoParcela.setDate(vencimentoParcela.getDate() + 1);
                else if (periodicidade === 2) vencimentoParcela.setDate(vencimentoParcela.getDate() + 6);
                else if (periodicidade === 3) vencimentoParcela.setMonth(vencimentoParcela.getMonth() + 1);
            }

            await transaction.commit();

            return {
                cliente_id,
                emprestimo: emprestimoCriado,
                parcelas
            };
        } catch (error) {
            await transaction.rollback();
            console.error('❌ Erro ao adicionar empréstimo para cliente existente:', error);
            throw new Error(`Erro ao adicionar empréstimo: ${error.message}`);
        }
    }
}

export default new AdicionarEmprestimoComCliente();

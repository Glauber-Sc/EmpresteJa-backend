import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';
import adicionarClientes from '../serviceClientes/adicionarClientes.js';
import adicionarEmprestimos from '../serviceEmprestimos/adicionarEmprestimos.js';
import adicionarParcelas from '../serviceParcelas/adicionarParcelas.js';
import { calcularEmprestimo } from '../../utils/calcularEmprestimo.js';
import { formatarData } from '../../utils/formatarData.js';

class AdicionarClienteComEmprestimo {
  async adicionar(adicionarBody) {
    const transaction = await clienteDB_empresteja.transaction();

    try {
      const clienteCriado = await adicionarClientes.adicionar(adicionarBody.cliente, transaction);
      const cliente_id = clienteCriado[0].id;

      const { valor_parcela, valor_total_com_juros } = calcularEmprestimo({
        valor_capital: adicionarBody.emprestimo.valor_capital,
        juros_percentual: adicionarBody.emprestimo.juros_percentual,
        qtd_parcelas: adicionarBody.emprestimo.qtd_parcelas
      });

      // ✅ Declarar o hoje antes de usar
      const hoje = new Date();
      hoje.setHours(0, 0, 0, 0);

      // ✅ Calcular vencimento da última parcela
      const periodicidade = adicionarBody.emprestimo.periodicidade_id;
      let vencimento = new Date(hoje);

      if (periodicidade === 1) {
        vencimento.setDate(vencimento.getDate() + 1); // diário: amanhã
      } else if (periodicidade === 2) {
        vencimento.setDate(vencimento.getDate() + 6); // semanal: daqui a 6 dias
      } else if (periodicidade === 3) {
        vencimento.setMonth(vencimento.getMonth() + 1); // mensal: próximo mês
      } else {
        throw new Error('Periodicidade inválida');
      }

      // ✅ Calcular vencimento final com base na quantidade de parcelas
      for (let i = 2; i <= adicionarBody.emprestimo.qtd_parcelas; i++) {
        if (periodicidade === 1) {
          vencimento.setDate(vencimento.getDate() + 1);
        } else if (periodicidade === 2) {
          vencimento.setDate(vencimento.getDate() + 6);
        } else if (periodicidade === 3) {
          vencimento.setMonth(vencimento.getMonth() + 1);
        }
      }

      const data_inicio = formatarData(hoje);
      const data_final = formatarData(vencimento);

      const emprestimoBody = {
        ...adicionarBody.emprestimo,
        cliente_id,
        valor_parcela,
        valor_total_com_juros,
        data_inicio,
        data_final
      };

      const emprestimoCriado = await adicionarEmprestimos.adicionar(emprestimoBody, transaction);
      const emprestimo_id = emprestimoCriado?.id || emprestimoCriado?.[0]?.id;
      if (!emprestimo_id) throw new Error('ID do empréstimo não encontrado.');

      // ✅ Criar as parcelas com as datas corretamente ajustadas
      const parcelas = [];
      let vencimentoParcela = new Date(hoje);

      // Primeiro vencimento
      if (periodicidade === 1) {
        vencimentoParcela.setDate(vencimentoParcela.getDate() + 1);
      } else if (periodicidade === 2) {
        vencimentoParcela.setDate(vencimentoParcela.getDate() + 6);
      } else if (periodicidade === 3) {
        vencimentoParcela.setMonth(vencimentoParcela.getMonth() + 1);
      }

      for (let i = 1; i <= adicionarBody.emprestimo.qtd_parcelas; i++) {
        const vencimentoFormatado = formatarData(vencimentoParcela);

        const parcelaCriada = await adicionarParcelas.adicionar({
          emprestimo_id,
          numero_parcela: i,
          valor_parcela,
          vencimento: vencimentoFormatado,
          data_pagamento: null
        }, transaction);

        parcelas.push(parcelaCriada);

        // Próximo vencimento
        if (periodicidade === 1) {
          vencimentoParcela.setDate(vencimentoParcela.getDate() + 1);
        } else if (periodicidade === 2) {
          vencimentoParcela.setDate(vencimentoParcela.getDate() + 6);
        } else if (periodicidade === 3) {
          vencimentoParcela.setMonth(vencimentoParcela.getMonth() + 1);
        }
      }

      await transaction.commit();

      return {
        cliente: clienteCriado[0],
        emprestimo: emprestimoCriado,
        parcelas
      };

    } catch (error) {
      await transaction.rollback();
      console.error('❌ Erro ao criar cliente+empréstimo+parcelas:', error);
      throw new Error(`Erro ao criar cliente com empréstimo: ${error.message}`);
    }
  }
}

export default new AdicionarClienteComEmprestimo();

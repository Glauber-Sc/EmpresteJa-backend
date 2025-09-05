import { QueryTypes } from 'sequelize';
import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';

class AlterarPagamentos {
    async alterar(atualizarBody) {
        const {
            id,
            emprestimo_id,
            valor_pago,
            data_pagamento
        } = atualizarBody;

        const [retornoAtualizar] = await clienteDB_empresteja.query(
            `
      UPDATE public.pagamentos
      SET emprestimo_id = $2, valor_pago = $3, data_pagamento = $4
      WHERE id = $1
      RETURNING *
    `,
            {
                bind: [id, emprestimo_id, valor_pago, data_pagamento],
                type: QueryTypes.SELECT,
            }
        );

        return retornoAtualizar;
    }
}

export default new AlterarPagamentos();

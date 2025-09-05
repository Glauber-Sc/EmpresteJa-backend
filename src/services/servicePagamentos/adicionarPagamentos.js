import { QueryTypes } from 'sequelize';
import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';
import { formatarData } from '../../utils/formatarData.js';
import { gerarCodigoPagamento } from '../../utils/gerarCodigoPagamento.js';


class AdicionarPagamentos {
    async adicionar(adicionarBody) {
        const {
            emprestimo_id,
            valor_pago
        } = adicionarBody;

        const data_pagamento = formatarData(new Date());
        const codigo_pagamento = await gerarCodigoPagamento(emprestimo_id);


        const retornoAdicionar = await clienteDB_empresteja.query(
            `
      INSERT INTO public.pagamentos (emprestimo_id, valor_pago, data_pagamento, codigo_pagamento)
      VALUES ($1, $2, $3, $4)
      RETURNING *
      `,
            {
                bind: [emprestimo_id, valor_pago, data_pagamento, codigo_pagamento],
                type: QueryTypes.SELECT,
            }
        );

        if (retornoAdicionar.length === 0) return;

        return retornoAdicionar[0];
    }
}

export default new AdicionarPagamentos();

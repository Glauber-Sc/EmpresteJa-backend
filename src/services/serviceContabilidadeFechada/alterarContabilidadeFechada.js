import { QueryTypes } from 'sequelize';

import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';

class AlterarcontabilidadeFechada {
    async alterar(atualizarBody) {
        const {
            data,
			foi_fechada,
			fechado_em
        } = atualizarBody;

        const [retornoAtualizar] = await clienteDB_empresteja.query(`
            UPDATE public.contabilidade_fechada
            SET foi_fechada = $2, fechado_em = $3
            WHERE data = $1
            RETURNING *
        `, {
            bind: [data, foi_fechada, fechado_em],
            type: QueryTypes.SELECT,
        })

        return retornoAtualizar;
    }
        
}

export default new AlterarcontabilidadeFechada();

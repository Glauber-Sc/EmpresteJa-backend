import { QueryTypes } from 'sequelize';

import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';

class AdicionarcontabilidadeFechada {
    async adicionar(adicionarBody) {
        const {
            data,
			fechado_em
        } = adicionarBody;

        const retornoAdicionar = await clienteDB_empresteja.query(`
            INSERT INTO public.contabilidade_fechada ("data", fechado_em)
            VALUES ($1, $2)
            RETURNING *
        `, {
            bind: [data, fechado_em],
            type: QueryTypes.SELECT,
        })
        if (retornoAdicionar.length === 0) return;

        return retornoAdicionar[0]
    }
        
}

export default new AdicionarcontabilidadeFechada();




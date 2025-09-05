import { QueryTypes } from 'sequelize';

import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';

class DeletarcontabilidadeFechada {
    async deletar(data) {
        const [retornoDeletado] = await clienteDB_empresteja.query(`
            DELETE FROM public.contabilidade_fechada c
            WHERE c.data = $1
            RETURNING *;        
        `, {
            bind: [data],
            type: QueryTypes.SELECT
        })
        if (retornoDeletado.length === 0) return;

        return retornoDeletado;
    }

    async buscar(data) {
        const contabilidade_fechada = await clienteDB_empresteja.query(`
            SELECT * FROM public.contabilidade_fechada c
            WHERE c.data = $1
        `, {
            bind: [data],
            type: QueryTypes.SELECT
        })
        if (contabilidade_fechada.length === 0) return;

        return contabilidade_fechada[0];
    }

}

export default new DeletarcontabilidadeFechada();

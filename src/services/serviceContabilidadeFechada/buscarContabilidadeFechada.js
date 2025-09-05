import { QueryTypes } from 'sequelize';

import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';

class BuscarcontabilidadeFechada {
    async buscarTodos() {
        const todos = await clienteDB_empresteja.query(`
            SELECT * FROM public.contabilidade_fechada            
        `, {
            type: QueryTypes.SELECT
        })
        if (todos.length === 0) return;

        return todos;
    }

    async buscarPorId(data) {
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

export default new BuscarcontabilidadeFechada();

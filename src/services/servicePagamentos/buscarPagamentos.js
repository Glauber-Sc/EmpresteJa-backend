import { QueryTypes } from 'sequelize';

import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';

class Buscarpagamentos {
    async buscarTodos() {
        const todos = await clienteDB_empresteja.query(`
            SELECT * FROM public.pagamentos            
        `, {
            type: QueryTypes.SELECT
        })
        if (todos.length === 0) return;

        return todos;
    }

    async buscarPorId(id) {
        const pagamentos = await clienteDB_empresteja.query(`
            SELECT * FROM public.pagamentos p
            WHERE p.id = $1
        `, {
            bind: [id],
            type: QueryTypes.SELECT
        })
        if (pagamentos.length === 0) return;

        return pagamentos[0];
    }

}

export default new Buscarpagamentos();

import { QueryTypes } from 'sequelize';

import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';

class Buscarparcelas {
    async buscarTodos() {
        const todos = await clienteDB_empresteja.query(`
            SELECT * FROM public.parcelas            
        `, {
            type: QueryTypes.SELECT
        })
        if (todos.length === 0) return;

        return todos;
    }

    async buscarPorId(id) {
        const parcelas = await clienteDB_empresteja.query(`
            SELECT * FROM public.parcelas p
            WHERE p.id = $1
        `, {
            bind: [id],
            type: QueryTypes.SELECT
        })
        if (parcelas.length === 0) return;

        return parcelas[0];
    }

}

export default new Buscarparcelas();

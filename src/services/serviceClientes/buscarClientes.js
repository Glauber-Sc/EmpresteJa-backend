import { QueryTypes } from 'sequelize';

import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';

class Buscarclientes {
    async buscarTodos() {
        const todos = await clienteDB_empresteja.query(`
            SELECT * FROM public.clientes            
        `, {
            type: QueryTypes.SELECT
        })
        if (todos.length === 0) return;

        return todos;
    }

    async buscarPorId(id) {
        const clientes = await clienteDB_empresteja.query(`
            SELECT * FROM public.clientes c
            WHERE c.id = $1
        `, {
            bind: [id],
            type: QueryTypes.SELECT
        })
        if (clientes.length === 0) return;

        return clientes[0];
    }

}

export default new Buscarclientes();

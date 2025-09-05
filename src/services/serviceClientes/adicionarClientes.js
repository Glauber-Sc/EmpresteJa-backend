import { QueryTypes } from 'sequelize';

import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';
import { formatarData } from '../../utils/formatarData.js';

class Adicionarclientes {
    async adicionar(adicionarBody, transaction) {
        const {
            nome,
            cpf,
            endereco,
            telefone_fixo,
            telefone_celular,
            bairro,
            descricao_negocio
        } = adicionarBody;

        const criado_em = formatarData(new Date());

        const [retornoAdicionar] = await clienteDB_empresteja.query(`
            INSERT INTO public.clientes (nome, cpf, endereco, telefone_fixo, telefone_celular, bairro, descricao_negocio, criado_em)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
            RETURNING id, nome, cpf, endereco, telefone_fixo, telefone_celular, bairro, descricao_negocio, criado_em
        `, {
            transaction,
            bind: [nome, cpf, endereco, telefone_fixo, telefone_celular, bairro, descricao_negocio, criado_em],
            type: QueryTypes.INSERT,
        })

        console.log("Cliente inserido com sucesso:", retornoAdicionar);
        return retornoAdicionar;
    }

}

export default new Adicionarclientes();

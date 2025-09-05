// import { QueryTypes } from 'sequelize';

// import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';

// class Alterarclientes {
//     async alterar(atualizarBody) {
//         const {
//             id,
// 			nome,
// 			cpf,
// 			endereco,
// 			telefone_fixo,
// 			telefone_celular,
// 			bairro,
// 			descricao_negocio,
// 			prioridade,
// 			criado_em
//         } = atualizarBody;

//         const [retornoAtualizar] = await clienteDB_empresteja.query(`
//             UPDATE public.clientes
//             SET nome = $2, cpf = $3, endereco = $4, telefone_fixo = $5, telefone_celular = $6, bairro = $7, descricao_negocio = $8, prioridade = $9, criado_em = $10
//             WHERE id = $1
//             RETURNING *
//         `, {
//             bind: [id, nome, cpf, endereco, telefone_fixo, telefone_celular, bairro, descricao_negocio, prioridade, criado_em],
//             type: QueryTypes.SELECT,
//         })

//         return retornoAtualizar;
//     }
        
// }

// export default new Alterarclientes();



import { QueryTypes } from 'sequelize';
import clienteDB_empresteja from '../../databases/clienteDB_sequelize.js';
import { formatarData } from '../../utils/formatarData.js';

class Alterarclientes {
  async alterar(atualizarBody) {
    const {
      id,
      nome,
      cpf,
      endereco,
      telefone_fixo,
      telefone_celular,
      bairro,
      descricao_negocio,
      prioridade
    } = atualizarBody;

    const atualizado_em = formatarData(new Date());

    const [retornoAtualizar] = await clienteDB_empresteja.query(`
      UPDATE public.clientes
      SET nome = $2, cpf = $3, endereco = $4, telefone_fixo = $5, telefone_celular = $6,
          bairro = $7, descricao_negocio = $8, prioridade = $9, atualizado_em = $10
      WHERE id = $1
      RETURNING *
    `, {
      bind: [
        id,
        nome,
        cpf,
        endereco,
        telefone_fixo,
        telefone_celular,
        bairro,
        descricao_negocio,
        prioridade,
        atualizado_em
      ],
      type: QueryTypes.SELECT,
    });

    return retornoAtualizar;
  }
}

export default new Alterarclientes();

import { QueryTypes } from "sequelize";
import clienteDB_empresteja from "../../databases/clienteDB_sequelize.js";

class SessaoService {
  async procuraUsuario(email) {
    try {
      const [usuario] = await clienteDB_empresteja.query(`
        SELECT * FROM public.usuarios
        WHERE email = $1
      `, {
        bind: [email],
        type: QueryTypes.SELECT
      });

      return usuario;
    } catch (error) {
      console.log('Erro no serviço de sessão procuraUsuario', error);
      return null;
    }
  }


  async criarUsuario({ nome, email, senhaHash }) {
  try {
    const [usuario] = await clienteDB_empresteja.query(`
      INSERT INTO public.usuarios (nome, email, senha)
      VALUES ($1, $2, $3)
      RETURNING id, nome, email, criado_em
    `, {
      bind: [nome, email, senhaHash],
      type: QueryTypes.INSERT
    });

    return usuario;
  } catch (error) {
    console.log('Erro ao criar usuário no serviço de sessão', error);
    throw error;
  }
}

}

export default new SessaoService();

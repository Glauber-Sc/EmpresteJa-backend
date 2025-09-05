import { Router } from 'express';
import controllerContabilidadeFechada from '../controllers/controllerContabilidadeFechada.js';

const roteadorContabilidadeFechada = Router();

roteadorContabilidadeFechada.get('/buscarTodos', controllerContabilidadeFechada.buscarTodos);
roteadorContabilidadeFechada.get('/buscar/:data', controllerContabilidadeFechada.buscarPorId);

roteadorContabilidadeFechada.post('/adicionar', controllerContabilidadeFechada.adicionarNovo);

roteadorContabilidadeFechada.put('/alterar', controllerContabilidadeFechada.alterar);

roteadorContabilidadeFechada.delete('/deletar/:data', controllerContabilidadeFechada.deletar);


roteadorContabilidadeFechada.post('/fechar', controllerContabilidadeFechada.fecharHoje);

export default roteadorContabilidadeFechada;

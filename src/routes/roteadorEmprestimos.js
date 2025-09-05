import { Router } from 'express';
import controllerEmprestimos from '../controllers/controllerEmprestimos.js';

const roteadorEmprestimos = Router();

roteadorEmprestimos.get('/buscarTodos', controllerEmprestimos.buscarTodos);
roteadorEmprestimos.get('/buscar/:id', controllerEmprestimos.buscarPorId);

roteadorEmprestimos.post('/adicionar', controllerEmprestimos.adicionarNovo);

roteadorEmprestimos.put('/alterar', controllerEmprestimos.alterar);

roteadorEmprestimos.delete('/deletar/:id', controllerEmprestimos.deletar);

export default roteadorEmprestimos;

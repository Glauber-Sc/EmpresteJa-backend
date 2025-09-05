import { Router } from 'express';
import controllerPagamentos from '../controllers/controllerPagamentos.js';

const roteadorPagamentos = Router();

roteadorPagamentos.get('/buscarTodos', controllerPagamentos.buscarTodos);
roteadorPagamentos.get('/buscar/:id', controllerPagamentos.buscarPorId);

roteadorPagamentos.post('/adicionar', controllerPagamentos.adicionarNovo);

roteadorPagamentos.put('/alterar', controllerPagamentos.alterar);

roteadorPagamentos.delete('/deletar/:id', controllerPagamentos.deletar);

export default roteadorPagamentos;

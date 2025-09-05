import { Router } from 'express';
import controllerClientes from '../controllers/controllerClientes.js';

const roteadorClientes = Router();

roteadorClientes.get('/buscarTodos', controllerClientes.buscarTodos);

roteadorClientes.get('/buscar/:id', controllerClientes.buscarPorId);

roteadorClientes.post('/adicionar', controllerClientes.adicionarNovo);

roteadorClientes.put('/alterar', controllerClientes.alterar);

roteadorClientes.delete('/deletar/:id', controllerClientes.deletar);

export default roteadorClientes;

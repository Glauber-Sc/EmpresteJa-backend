import { Router } from 'express';
import controllerPeriodicidades from '../controllers/controllerPeriodicidades.js';

const roteadorPeriodicidades = Router();

roteadorPeriodicidades.get('/buscarTodos', controllerPeriodicidades.buscarTodos);
roteadorPeriodicidades.get('/buscar/:id', controllerPeriodicidades.buscarPorId);

export default roteadorPeriodicidades;

import buscarPeriodicidades from '../services/servicePeriodicidades/buscarPeriodicidades.js';

class ControllerPeriodicidades {
    async buscarTodos(req, res) {
        try {
            const todos = await buscarPeriodicidades.buscarTodos();
            if (!todos) return res.status(404).json({
                message: "Periodicidades n�o encontrados"
            })

            return res.json(todos)
        } catch (error) {
            console.log('Erro no controller periodicidades buscar todos', error)
            return res.status(500).json({
                message: "Erro interno ao buscar todos periodicidades controller",
                error: error.message
            })
        }
    }

    async buscarPorId(req, res) {
        try {
            const { id } = req.params;

            const periodicidades = await buscarPeriodicidades.buscarPorId(id);
            if (!periodicidades) return res.status(404).json({
                message: "Periodicidades n�o encontrado(a)"
            })

            return res.json(periodicidades)
        } catch (error) {
            console.log('Erro no controller periodicidades buscar', error)
            return res.status(500).json({
                message: "Erro interno ao buscar por id de periodicidades",
                error: error.message
            })
        }
    }

}

export default new ControllerPeriodicidades();

import inscricaoController from './controller/inscricaoController.js';
import criarcontaController from './controller/criar_contaController.js';
import escolaridadeController from './controller/escolaridadeController.js';
import esqueciSenhaController from './controller/esqueciSenhaController.js';
import agendamentoController from './controller/agendamentoController.js';

export function adicionarRotas(api) {
  api.use(inscricaoController);
  api.use(criarcontaController);
  api.use(escolaridadeController);
  api.use(esqueciSenhaController);
  api.use(agendamentoController);
}

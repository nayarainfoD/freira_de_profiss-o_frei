import * as repo from '../Repository/criar_contaRepository.js';

import { Router } from "express";
const endpoints = Router();

endpoints.get('/criar_conta', async (req, resp) => {
  let registros = await repo.listarcriar_conta();
  resp.send(registros);
})

endpoints.get('/criar_conta/filtro', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await repo.filtrarPorNome(nome);
  resp.send(registros);
})

endpoints.get('/criar_conta/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let registros = await repo.consultarcriar_conta(id);
  resp.send(registros);
})

endpoints.post('/criar_conta', async (req, resp) => {
  let novocriarconta = req.body;

  let id = await repo.inserircriar_conta(novocriarconta);
  resp.send({ novoId: id });
})

endpoints.put('/criar_conta/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repo.alterarcriar_conta(id, novosDados);
  resp.send();
})

endpoints.delete('/criar_conta/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repo.deletarcriar_conta(id); // <--- nome correto aqui
  resp.send();
})

export default endpoints;

import * as repo from '../Repository/inscricaoRepository.js';

import { Router } from "express";
const endpoints = Router();


endpoints.get('/inscricao', async (req, resp) => {
  let registros = await repo.listarinscricao();
  resp.send(registros);
})


endpoints.get('/inscricao/filtro', async (req, resp) => {
  let nome = req.query.nome;
  let registros = await repo.filtrarPorNome(nome);
  resp.send(registros);
})


endpoints.get('/inscricao/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let registros = await repo.consultarinscricao(id);
  resp.send(registros);
})



endpoints.post('/inscricao', async (req, resp) => {
  let novoinscricao = req.body;

  let id = await repo.inseririnscricao(novoinscricao);
  resp.send({ novoId: id });
})


endpoints.put('/inscricao/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repo.alterarinscricao(id, novosDados);
  resp.send();
})


endpoints.delete('/inscricao/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repo.removerinscricao(id);
  resp.send();
})




export default endpoints;
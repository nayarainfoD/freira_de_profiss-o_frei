import * as repo from '../Repository/jaFoiAlunoRepository.js';

import { Router } from "express";
const endpoints = Router();


endpoints.get('/jafoialuno', async (req, resp) => {
  let registros = await repo.listarjafoialuno();
  resp.send(registros);
})


endpoints.get('/jafoialuno/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let registros = await repo.consultarjafoialuno(id);
  resp.send(registros);
})


endpoints.post('/jafoialuno', async (req, resp) => {
  let novo = req.body;

  let id = await repo.inserirjafoialuno(novo);
  resp.send({ novoId: id });
})


endpoints.put('/jafoialuno/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repo.alterarjafoialuno(id, novosDados);
  resp.send();
})


endpoints.delete('/jafoialuno/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repo.removerjafoialuno(id);
  resp.send();
})


export default endpoints;

import * as repo from '../Repository/agendamentoRepository.js';

import { Router } from "express";
const endpoints = Router();


endpoints.get('/agendamento', async (req, resp) => {
  let registros = await repo.listaragendamento();
  resp.send(registros);
})


endpoints.get('/agendamento/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let registros = await repo.consultaragendamento(id);
  resp.send(registros);
})


endpoints.post('/agendamento', async (req, resp) => {
  let novo = req.body;

  let id = await repo.inseriragendamento(novo);
  resp.send({ novoId: id });
})


endpoints.put('/agendamento/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repo.alteraragendamento(id, novosDados);
  resp.send();
})


endpoints.delete('/agendamento/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repo.removeragendamento(id);
  resp.send();
})


export default endpoints;

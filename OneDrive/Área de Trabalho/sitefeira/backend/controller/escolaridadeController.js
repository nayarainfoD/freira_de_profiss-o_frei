import * as repo from '../Repository/escolaridadeRepository.js';

import { Router } from "express";
const endpoints = Router();


endpoints.get('/escolaridade', async (req, resp) => {
  let registros = await repo.listarescolaridade();
  resp.send(registros);
})


endpoints.get('/escolaridade/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let registros = await repo.consultarescolaridade(id);
  resp.send(registros);
})


endpoints.post('/escolaridade', async (req, resp) => {
  let novoescolaridade = req.body;

  let id = await repo.inserirescolaridade(novoescolaridade);
  resp.send({ novoId: id });
})


endpoints.put('/escolaridade/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repo.alterarescolaridade(id, novosDados);
  resp.send();
})


endpoints.delete('/escolaridade/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repo.removerescolaridade(id);
  resp.send();
})


export default endpoints;

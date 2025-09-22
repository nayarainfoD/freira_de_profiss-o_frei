import * as repo from '../Repository/esqueciSenhaRepository.js';

import { Router } from "express";
const endpoints = Router();

endpoints.get('/esqueciSenha', async (req, resp) => {
  let registros = await repo.listarEsqueciSenha();
  resp.send(registros);
})

endpoints.get('/esqueciSenha/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let registros = await repo.consultarEsqueciSenha(id);
  resp.send(registros);
})

endpoints.post('/esqueciSenha', async (req, resp) => {
  let novo = req.body;

  let id = await repo.inserirEsqueciSenha(novo);
  resp.send({ novoId: id });
})

endpoints.put('/esqueciSenha/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repo.alterarEsqueciSenha(id, novosDados);
  resp.send();
})

endpoints.delete('/esqueciSenha/:id', async (req, resp) => {
  let id = Number(req.params.id);

  await repo.removerEsqueciSenha(id);
  resp.send();
})

export default endpoints;

import * as service from '../services/campanha.service.js';
import { ErroDeValidacao } from '../services/campanha.service.js';

export async function listar(req, res) {
  try {
    res.json(await service.listar());
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro interno ao listar as campanhas.' });
  }
}

export async function buscarPorId(req, res) {
  try {
    const campanha = await service.buscarPorId(req.params.id);
    if (!campanha) {
      return res.status(404).json({ error: 'Campanha não encontrada.' });
    }
    res.json(campanha);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro interno ao buscar a campanha.' });
  }
}

export async function criar(req, res) {
  try {
    const { titulo, descricao, meta, status } = req.body ?? {};
    const campanha = await service.cadastrarCampanha(titulo, descricao, meta, status);
    res.status(201).json(campanha);
  } catch (error) {
    if (error instanceof ErroDeValidacao) {
      return res.status(400).json({ error: error.message });
    }
    console.error(error);
    res.status(500).json({ error: 'Erro interno ao criar a campanha.' });
  }
  
}

export async function atualizar(req, res) {
  try {
    const { titulo, descricao, meta, status } = req.body ?? {};
    const campanha = await service.atualizarCampanha(req.params.id, titulo, descricao, meta, status);
    if (!campanha) {
      return res.status(404).json({ error: 'Campanha não encontrada.' });
    }
    res.json(campanha);
  } catch (error) {
    if (error instanceof ErroDeValidacao) {
      return res.status(400).json({ error: error.message });
    }
    console.error(error);
    res.status(500).json({ error: 'Erro interno ao atualizar a campanha.' });
  }
}

export async function remover(req, res) {
  try {
    const removida = await service.removerCampanha(req.params.id);
    if (!removida) {
      return res.status(404).json({ error: 'Campanha não encontrada.' });
    }
    res.status(204).end();
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro interno ao remover a campanha.' });
  }
}
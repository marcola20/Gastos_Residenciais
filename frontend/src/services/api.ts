import axios from 'axios';
import type {
  Pessoa, PessoaRequest,
  Categoria, CategoriaRequest,
  Transacao, TransacaoRequest,
  RelatorioPorPessoa, RelatorioPorCategoria,
} from '../types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'https://localhost:7249/api',
});

export const pessoasApi = {
  listar: () => api.get<Pessoa[]>('/pessoas').then(r => r.data),
  obterPorId: (id: number) => api.get<Pessoa>(`/pessoas/${id}`).then(r => r.data),
  criar: (dto: PessoaRequest) => api.post<Pessoa>('/pessoas', dto).then(r => r.data),
  atualizar: (id: number, dto: PessoaRequest) =>
    api.put<Pessoa>(`/pessoas/${id}`, dto).then(r => r.data),
  deletar: (id: number) => api.delete(`/pessoas/${id}`),
};

export const categoriasApi = {
  listar: () => api.get<Categoria[]>('/categorias').then(r => r.data),
  criar: (dto: CategoriaRequest) => api.post<Categoria>('/categorias', dto).then(r => r.data),
};

export const transacoesApi = {
  listar: () => api.get<Transacao[]>('/transacoes').then(r => r.data),
  criar: (dto: TransacaoRequest) => api.post<Transacao>('/transacoes', dto).then(r => r.data),
};

export interface FiltroRelatorio {
  dataInicio?: string;
  dataFim?: string;
}

export const relatoriosApi = {
  porPessoa: (filtro?: FiltroRelatorio) =>
    api.get<RelatorioPorPessoa>('/relatorios/por-pessoa', { params: filtro }).then(r => r.data),
  porCategoria: (filtro?: FiltroRelatorio) =>
    api.get<RelatorioPorCategoria>('/relatorios/por-categoria', { params: filtro }).then(r => r.data),
};

export type FinalidadeCategoria = 'Despesa' | 'Receita' | 'Ambas';
export type TipoTransacao = 'Despesa' | 'Receita';

export interface Pessoa {
  id: number;
  nome: string;
  idade: number;
}

export interface Categoria {
  id: number;
  descricao: string;
  finalidade: FinalidadeCategoria;
}

export interface Transacao {
  id: number;
  descricao: string;
  valor: number;
  tipo: TipoTransacao;
  data: string;
  categoriaId: number;
  categoriaDescricao: string;
  pessoaId: number;
  pessoaNome: string;
}

export interface PessoaRequest {
  nome: string;
  idade: number;
}

export interface CategoriaRequest {
  descricao: string;
  finalidade: FinalidadeCategoria;
}

export interface TransacaoRequest {
  descricao: string;
  valor: number;
  tipo: TipoTransacao;
  data: string;
  categoriaId: number;
  pessoaId: number;
}

export interface TotalPorPessoa {
  pessoaId: number;
  pessoaNome: string;
  pessoaIdade: number;
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}

export interface RelatorioPorPessoa {
  pessoas: TotalPorPessoa[];
  totalGeralReceitas: number;
  totalGeralDespesas: number;
  saldoLiquido: number;
}

export interface TotalPorCategoria {
  categoriaId: number;
  categoriaDescricao: string;
  finalidade: string;
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}

export interface RelatorioPorCategoria {
  categorias: TotalPorCategoria[];
  totalGeralReceitas: number;
  totalGeralDespesas: number;
  saldoLiquido: number;
}

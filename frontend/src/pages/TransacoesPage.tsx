import { useEffect, useState } from 'react';
import { transacoesApi, pessoasApi, categoriasApi } from '../services/api';
import type { Transacao, TransacaoRequest, TipoTransacao, Pessoa, Categoria } from '../types';
import { PageHeader } from '../components/PageHeader';
import { AlertMessage } from '../components/AlertMessage';
import { CurrencyCell } from '../components/CurrencyCell';

const hoje = () => new Date().toISOString().split('T')[0];

const FORM_VAZIO: TransacaoRequest = {
  descricao: '',
  valor: 0,
  tipo: 'Despesa',
  data: hoje(),
  categoriaId: 0,
  pessoaId: 0,
};

export function TransacoesPage() {
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [form, setForm] = useState<TransacaoRequest>(FORM_VAZIO);
  const [alerta, setAlerta] = useState<{ tipo: 'error' | 'success'; msg: string } | null>(null);
  const [carregando, setCarregando] = useState(false);

  const carregarDados = async () => {
    const [t, p, c] = await Promise.all([
      transacoesApi.listar(),
      pessoasApi.listar(),
      categoriasApi.listar(),
    ]);
    setTransacoes(t);
    setPessoas(p);
    setCategorias(c);
  };

  useEffect(() => { carregarDados(); }, []);

  const categoriasFiltradas = categorias.filter(c =>
    c.finalidade === 'Ambas' || c.finalidade === form.tipo
  );

  const handleTipoChange = (tipo: TipoTransacao) => {
    setForm(f => ({ ...f, tipo, categoriaId: 0 }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlerta(null);
    setCarregando(true);

    try {
      await transacoesApi.criar(form);
      setAlerta({ tipo: 'success', msg: 'Transação cadastrada com sucesso!' });
      setForm(FORM_VAZIO);
      await carregarDados();
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { mensagem?: string } } })
        ?.response?.data?.mensagem ?? 'Erro ao cadastrar transação.';
      setAlerta({ tipo: 'error', msg });
    } finally {
      setCarregando(false);
    }
  };

  const formatarData = (iso: string) => {
    const [dataPart] = iso.split('T');
    const [ano, mes, dia] = dataPart.split('-');
    return `${dia}/${mes}/${ano}`;
  };

  return (
    <div>
      <PageHeader title="Transações" subtitle="Registre entradas e saídas financeiras." />

      {alerta && <AlertMessage type={alerta.tipo} message={alerta.msg} />}

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Nova Transação</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Descrição <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              maxLength={400}
              required
              value={form.descricao}
              onChange={e => setForm(f => ({ ...f, descricao: e.target.value }))}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Descreva a transação"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Valor (R$) <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              min={0.01}
              step={0.01}
              required
              value={form.valor || ''}
              onChange={e => setForm(f => ({ ...f, valor: Number(e.target.value) }))}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="0,00"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Data <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              required
              value={form.data}
              onChange={e => setForm(f => ({ ...f, data: e.target.value }))}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Tipo <span className="text-red-500">*</span>
            </label>
            <div className="flex gap-3 mt-1">
              {(['Despesa', 'Receita'] as TipoTransacao[]).map(tipo => (
                <label key={tipo} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="tipo"
                    value={tipo}
                    checked={form.tipo === tipo}
                    onChange={() => handleTipoChange(tipo)}
                    className="accent-blue-600"
                  />
                  <span className={`text-sm font-medium ${tipo === 'Despesa' ? 'text-red-600' : 'text-green-600'}`}>
                    {tipo}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Pessoa <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={form.pessoaId || ''}
              onChange={e => setForm(f => ({ ...f, pessoaId: Number(e.target.value) }))}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Selecione uma pessoa</option>
              {pessoas.map(p => (
                <option key={p.id} value={p.id}>
                  {p.nome} ({p.idade} anos{p.idade < 18 ? ' — menor' : ''})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Categoria <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={form.categoriaId || ''}
              onChange={e => setForm(f => ({ ...f, categoriaId: Number(e.target.value) }))}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              <option value="">Selecione uma categoria</option>
              {categoriasFiltradas.map(c => (
                <option key={c.id} value={c.id}>
                  {c.descricao} ({c.finalidade})
                </option>
              ))}
            </select>
            {categoriasFiltradas.length === 0 && (
              <p className="text-xs text-yellow-600 mt-1">
                Nenhuma categoria compatível com "{form.tipo}". Cadastre uma na aba Categorias.
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          disabled={carregando}
          className="mt-4 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2 rounded-lg disabled:opacity-50"
        >
          {carregando ? 'Salvando...' : 'Cadastrar'}
        </button>
      </form>

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3 text-left">Data</th>
              <th className="px-4 py-3 text-left">Descrição</th>
              <th className="px-4 py-3 text-left">Tipo</th>
              <th className="px-4 py-3 text-left">Valor</th>
              <th className="px-4 py-3 text-left">Categoria</th>
              <th className="px-4 py-3 text-left">Pessoa</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {transacoes.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-6 text-center text-gray-400">
                  Nenhuma transação cadastrada.
                </td>
              </tr>
            )}
            {transacoes.map(t => (
              <tr key={t.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-gray-500">{formatarData(t.data)}</td>
                <td className="px-4 py-3 text-gray-800">{t.descricao}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    t.tipo === 'Despesa'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-green-100 text-green-700'
                  }`}>
                    {t.tipo}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <CurrencyCell value={t.tipo === 'Despesa' ? -t.valor : t.valor} colored />
                </td>
                <td className="px-4 py-3 text-gray-600">{t.categoriaDescricao}</td>
                <td className="px-4 py-3 text-gray-600">{t.pessoaNome}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

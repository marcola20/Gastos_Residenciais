import { useEffect, useState, useCallback } from 'react';
import { relatoriosApi } from '../services/api';
import type { FiltroRelatorio } from '../services/api';
import type { RelatorioPorPessoa, RelatorioPorCategoria } from '../types';
import { PageHeader } from '../components/PageHeader';
import { CurrencyCell } from '../components/CurrencyCell';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';

type Aba = 'pessoa' | 'categoria';

const CORES = { receitas: '#22c55e', despesas: '#ef4444' };

function formatarBRL(valor: number) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function RelatoriosPage() {
  const [aba, setAba] = useState<Aba>('pessoa');
  const [relatorioPessoa, setRelatorioPessoa] = useState<RelatorioPorPessoa | null>(null);
  const [relatorioCategoria, setRelatorioCategoria] = useState<RelatorioPorCategoria | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [dataInicio, setDataInicio] = useState('');
  const [dataFim, setDataFim] = useState('');

  const carregarRelatorio = useCallback(async () => {
    setCarregando(true);
    const filtro: FiltroRelatorio = {};
    if (dataInicio) filtro.dataInicio = dataInicio;
    if (dataFim) filtro.dataFim = dataFim;

    try {
      if (aba === 'pessoa') {
        setRelatorioPessoa(await relatoriosApi.porPessoa(filtro));
      } else {
        setRelatorioCategoria(await relatoriosApi.porCategoria(filtro));
      }
    } finally {
      setCarregando(false);
    }
  }, [aba, dataInicio, dataFim]);

  useEffect(() => { carregarRelatorio(); }, [carregarRelatorio]);

  const limparFiltro = () => {
    setDataInicio('');
    setDataFim('');
  };

  const dadosBarraPessoa = relatorioPessoa?.pessoas.map(p => ({
    nome: p.pessoaNome,
    receitas: p.totalReceitas,
    despesas: p.totalDespesas,
  })) ?? [];

  const dadosBarraCategoria = relatorioCategoria?.categorias
    .filter(c => c.totalReceitas > 0 || c.totalDespesas > 0)
    .map(c => ({
      nome: c.categoriaDescricao,
      receitas: c.totalReceitas,
      despesas: c.totalDespesas,
    })) ?? [];

  return (
    <div>
      <PageHeader title="Relatórios" subtitle="Consulte totais de receitas, despesas e saldo." />

      <div className="flex flex-wrap items-end gap-4 mb-6">
        <div className="flex gap-2">
          {(['pessoa', 'categoria'] as Aba[]).map(a => (
            <button
              key={a}
              onClick={() => setAba(a)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                aba === a
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-600 border hover:bg-gray-50'
              }`}
            >
              {a === 'pessoa' ? 'Por Pessoa' : 'Por Categoria'}
            </button>
          ))}
        </div>

        <div className="flex items-end gap-3 ml-auto">
          <div>
            <label className="block text-xs text-gray-500 mb-1">De</label>
            <input
              type="date"
              value={dataInicio}
              onChange={e => setDataInicio(e.target.value)}
              className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Até</label>
            <input
              type="date"
              value={dataFim}
              onChange={e => setDataFim(e.target.value)}
              className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          {(dataInicio || dataFim) && (
            <button
              onClick={limparFiltro}
              className="text-xs text-gray-500 hover:text-gray-700 px-3 py-2 border rounded-lg"
            >
              Limpar
            </button>
          )}
        </div>
      </div>

      {carregando && <p className="text-gray-400 text-sm">Carregando...</p>}

      {aba === 'pessoa' && relatorioPessoa && !carregando && (
        <>
          <div className="bg-white rounded-xl shadow overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3 text-left">Pessoa</th>
                  <th className="px-4 py-3 text-left">Idade</th>
                  <th className="px-4 py-3 text-right">Receitas</th>
                  <th className="px-4 py-3 text-right">Despesas</th>
                  <th className="px-4 py-3 text-right">Saldo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {relatorioPessoa.pessoas.map(p => (
                  <tr key={p.pessoaId} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-800">{p.pessoaNome}</td>
                    <td className="px-4 py-3 text-gray-500">{p.pessoaIdade} anos</td>
                    <td className="px-4 py-3 text-right text-green-600">
                      <CurrencyCell value={p.totalReceitas} />
                    </td>
                    <td className="px-4 py-3 text-right text-red-600">
                      <CurrencyCell value={p.totalDespesas} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <CurrencyCell value={p.saldo} colored />
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-gray-100 font-semibold text-gray-700">
                <tr>
                  <td className="px-4 py-3" colSpan={2}>Total Geral</td>
                  <td className="px-4 py-3 text-right text-green-700">
                    <CurrencyCell value={relatorioPessoa.totalGeralReceitas} />
                  </td>
                  <td className="px-4 py-3 text-right text-red-700">
                    <CurrencyCell value={relatorioPessoa.totalGeralDespesas} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <CurrencyCell value={relatorioPessoa.saldoLiquido} colored />
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {dadosBarraPessoa.length > 0 && (
            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-sm font-semibold text-gray-700 mb-4">Receitas vs Despesas por Pessoa</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dadosBarraPessoa}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="nome" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={v => formatarBRL(v)} />
                  <Tooltip formatter={(v: number) => formatarBRL(v)} />
                  <Legend />
                  <Bar dataKey="receitas" name="Receitas" fill={CORES.receitas} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="despesas" name="Despesas" fill={CORES.despesas} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </>
      )}

      {aba === 'categoria' && relatorioCategoria && !carregando && (
        <>
          <div className="bg-white rounded-xl shadow overflow-x-auto mb-6">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3 text-left">Categoria</th>
                  <th className="px-4 py-3 text-left">Finalidade</th>
                  <th className="px-4 py-3 text-right">Receitas</th>
                  <th className="px-4 py-3 text-right">Despesas</th>
                  <th className="px-4 py-3 text-right">Saldo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {relatorioCategoria.categorias.map(c => (
                  <tr key={c.categoriaId} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-800">{c.categoriaDescricao}</td>
                    <td className="px-4 py-3 text-gray-500">{c.finalidade}</td>
                    <td className="px-4 py-3 text-right text-green-600">
                      <CurrencyCell value={c.totalReceitas} />
                    </td>
                    <td className="px-4 py-3 text-right text-red-600">
                      <CurrencyCell value={c.totalDespesas} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <CurrencyCell value={c.saldo} colored />
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-gray-100 font-semibold text-gray-700">
                <tr>
                  <td className="px-4 py-3" colSpan={2}>Total Geral</td>
                  <td className="px-4 py-3 text-right text-green-700">
                    <CurrencyCell value={relatorioCategoria.totalGeralReceitas} />
                  </td>
                  <td className="px-4 py-3 text-right text-red-700">
                    <CurrencyCell value={relatorioCategoria.totalGeralDespesas} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <CurrencyCell value={relatorioCategoria.saldoLiquido} colored />
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>

          {dadosBarraCategoria.length > 0 && (
            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-sm font-semibold text-gray-700 mb-4">Receitas vs Despesas por Categoria</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={dadosBarraCategoria}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="nome" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={v => formatarBRL(v)} />
                  <Tooltip formatter={(v: number) => formatarBRL(v)} />
                  <Legend />
                  <Bar dataKey="receitas" name="Receitas" fill={CORES.receitas} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="despesas" name="Despesas" fill={CORES.despesas} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </>
      )}
    </div>
  );
}

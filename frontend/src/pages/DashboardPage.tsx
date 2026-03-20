import { useEffect, useState } from 'react';
import { relatoriosApi } from '../services/api';
import type { RelatorioPorPessoa, RelatorioPorCategoria } from '../types';
import { PageHeader } from '../components/PageHeader';
import { CurrencyCell } from '../components/CurrencyCell';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts';

const CORES_PIE = ['#22c55e', '#ef4444'];
const CORES_BARRA = { receitas: '#22c55e', despesas: '#ef4444' };

function formatarBRL(valor: number) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export function DashboardPage() {
  const [relatorioPessoa, setRelatorioPessoa] = useState<RelatorioPorPessoa | null>(null);
  const [relatorioCategoria, setRelatorioCategoria] = useState<RelatorioPorCategoria | null>(null);

  useEffect(() => {
    Promise.all([
      relatoriosApi.porPessoa(),
      relatoriosApi.porCategoria(),
    ]).then(([p, c]) => {
      setRelatorioPessoa(p);
      setRelatorioCategoria(c);
    });
  }, []);

  if (!relatorioPessoa || !relatorioCategoria) {
    return <p className="text-gray-400 text-sm">Carregando...</p>;
  }

  const { totalGeralReceitas, totalGeralDespesas, saldoLiquido } = relatorioPessoa;

  const dadosPie = [
    { name: 'Receitas', value: totalGeralReceitas },
    { name: 'Despesas', value: totalGeralDespesas },
  ];

  const dadosBarraPessoa = relatorioPessoa.pessoas.map(p => ({
    nome: p.pessoaNome,
    receitas: p.totalReceitas,
    despesas: p.totalDespesas,
  }));

  const dadosBarraCategoria = relatorioCategoria.categorias
    .filter(c => c.totalReceitas > 0 || c.totalDespesas > 0)
    .map(c => ({
      nome: c.categoriaDescricao,
      receitas: c.totalReceitas,
      despesas: c.totalDespesas,
    }));

  return (
    <div>
      <PageHeader title="Dashboard" subtitle="Visao geral das finanças residenciais." />

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow p-5 flex items-center gap-4">
          <div className="bg-green-100 text-green-600 rounded-lg p-3">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-medium">Total Receitas</p>
            <p className="text-lg font-bold text-green-600">
              <CurrencyCell value={totalGeralReceitas} />
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-5 flex items-center gap-4">
          <div className="bg-red-100 text-red-600 rounded-lg p-3">
            <TrendingDown size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-medium">Total Despesas</p>
            <p className="text-lg font-bold text-red-600">
              <CurrencyCell value={totalGeralDespesas} />
            </p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow p-5 flex items-center gap-4">
          <div className={`rounded-lg p-3 ${saldoLiquido >= 0 ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'}`}>
            <Wallet size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-500 uppercase font-medium">Saldo Líquido</p>
            <p className="text-lg font-bold">
              <CurrencyCell value={saldoLiquido} colored />
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Receitas vs Despesas</h2>
          {totalGeralReceitas === 0 && totalGeralDespesas === 0 ? (
            <p className="text-gray-400 text-sm text-center py-10">Sem dados para exibir.</p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={dadosPie}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={4}
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {dadosPie.map((_, i) => (
                    <Cell key={i} fill={CORES_PIE[i]} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: number) => formatarBRL(v)} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Por Pessoa</h2>
          {dadosBarraPessoa.length === 0 ? (
            <p className="text-gray-400 text-sm text-center py-10">Sem dados para exibir.</p>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={dadosBarraPessoa}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="nome" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} tickFormatter={v => formatarBRL(v)} />
                <Tooltip formatter={(v: number) => formatarBRL(v)} />
                <Legend />
                <Bar dataKey="receitas" name="Receitas" fill={CORES_BARRA.receitas} radius={[4, 4, 0, 0]} />
                <Bar dataKey="despesas" name="Despesas" fill={CORES_BARRA.despesas} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {dadosBarraCategoria.length > 0 && (
        <div className="bg-white rounded-xl shadow p-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Por Categoria</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dadosBarraCategoria}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="nome" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={v => formatarBRL(v)} />
              <Tooltip formatter={(v: number) => formatarBRL(v)} />
              <Legend />
              <Bar dataKey="receitas" name="Receitas" fill={CORES_BARRA.receitas} radius={[4, 4, 0, 0]} />
              <Bar dataKey="despesas" name="Despesas" fill={CORES_BARRA.despesas} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

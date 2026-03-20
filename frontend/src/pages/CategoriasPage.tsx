import { useEffect, useState } from 'react';
import { categoriasApi } from '../services/api';
import type { Categoria, CategoriaRequest, FinalidadeCategoria } from '../types';
import { PageHeader } from '../components/PageHeader';
import { AlertMessage } from '../components/AlertMessage';

const FORM_VAZIO: CategoriaRequest = { descricao: '', finalidade: 'Despesa' };

const FINALIDADE_LABELS: Record<FinalidadeCategoria, string> = {
  Despesa: 'Despesa',
  Receita: 'Receita',
  Ambas: 'Ambas (Despesa e Receita)',
};

const FINALIDADE_BADGE: Record<FinalidadeCategoria, string> = {
  Despesa: 'bg-red-100 text-red-700',
  Receita: 'bg-green-100 text-green-700',
  Ambas: 'bg-blue-100 text-blue-700',
};

export function CategoriasPage() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [form, setForm] = useState<CategoriaRequest>(FORM_VAZIO);
  const [alerta, setAlerta] = useState<{ tipo: 'error' | 'success'; msg: string } | null>(null);
  const [carregando, setCarregando] = useState(false);

  const carregarCategorias = async () => {
    const dados = await categoriasApi.listar();
    setCategorias(dados);
  };

  useEffect(() => { carregarCategorias(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAlerta(null);
    setCarregando(true);

    try {
      await categoriasApi.criar(form);
      setAlerta({ tipo: 'success', msg: 'Categoria cadastrada com sucesso!' });
      setForm(FORM_VAZIO);
      await carregarCategorias();
    } catch {
      setAlerta({ tipo: 'error', msg: 'Erro ao cadastrar categoria.' });
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div>
      <PageHeader title="Categorias" subtitle="Categorias agrupam transações por tipo e finalidade." />

      {alerta && <AlertMessage type={alerta.tipo} message={alerta.msg} />}

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Nova Categoria</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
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
              placeholder="Ex.: Alimentação, Salário..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Finalidade <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={form.finalidade}
              onChange={e =>
                setForm(f => ({ ...f, finalidade: e.target.value as FinalidadeCategoria }))
              }
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            >
              {(Object.keys(FINALIDADE_LABELS) as FinalidadeCategoria[]).map(f => (
                <option key={f} value={f}>{FINALIDADE_LABELS[f]}</option>
              ))}
            </select>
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

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3 text-left">ID</th>
              <th className="px-4 py-3 text-left">Descrição</th>
              <th className="px-4 py-3 text-left">Finalidade</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {categorias.length === 0 && (
              <tr>
                <td colSpan={3} className="px-4 py-6 text-center text-gray-400">
                  Nenhuma categoria cadastrada.
                </td>
              </tr>
            )}
            {categorias.map(c => (
              <tr key={c.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-gray-500">{c.id}</td>
                <td className="px-4 py-3 text-gray-800">{c.descricao}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${FINALIDADE_BADGE[c.finalidade]}`}>
                    {c.finalidade}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

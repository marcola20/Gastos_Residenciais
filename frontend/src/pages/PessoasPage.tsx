import { useEffect, useState } from 'react';
import { pessoasApi } from '../services/api';
import type { Pessoa, PessoaRequest } from '../types';
import { PageHeader } from '../components/PageHeader';
import { AlertMessage } from '../components/AlertMessage';

const FORM_VAZIO: PessoaRequest = { nome: '', idade: 0 };

export function PessoasPage() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [form, setForm] = useState<PessoaRequest>(FORM_VAZIO);
  const [editandoId, setEditandoId] = useState<number | null>(null);
  const [alerta, setAlerta] = useState<{ tipo: 'error' | 'success'; msg: string } | null>(null);
  const [carregando, setCarregando] = useState(false);

  const carregarPessoas = async () => {
    const dados = await pessoasApi.listar();
    setPessoas(dados);
  };

  useEffect(() => { carregarPessoas(); }, []);

  const limparAlerta = () => setAlerta(null);

  const iniciarEdicao = (pessoa: Pessoa) => {
    setEditandoId(pessoa.id);
    setForm({ nome: pessoa.nome, idade: pessoa.idade });
    limparAlerta();
  };

  const cancelarEdicao = () => {
    setEditandoId(null);
    setForm(FORM_VAZIO);
    limparAlerta();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    limparAlerta();
    setCarregando(true);

    try {
      if (editandoId !== null) {
        await pessoasApi.atualizar(editandoId, form);
        setAlerta({ tipo: 'success', msg: 'Pessoa atualizada com sucesso!' });
        setEditandoId(null);
      } else {
        await pessoasApi.criar(form);
        setAlerta({ tipo: 'success', msg: 'Pessoa cadastrada com sucesso!' });
      }
      setForm(FORM_VAZIO);
      await carregarPessoas();
    } catch {
      setAlerta({ tipo: 'error', msg: 'Erro ao salvar pessoa. Verifique os dados.' });
    } finally {
      setCarregando(false);
    }
  };

  const handleDeletar = async (id: number, nome: string) => {
    if (!confirm(`Deseja remover "${nome}"? Todas as transações dela serão excluídas.`)) return;
    try {
      await pessoasApi.deletar(id);
      setAlerta({ tipo: 'success', msg: 'Pessoa removida com sucesso.' });
      await carregarPessoas();
    } catch {
      setAlerta({ tipo: 'error', msg: 'Erro ao remover pessoa.' });
    }
  };

  return (
    <div>
      <PageHeader title="Pessoas" subtitle="Gerencie as pessoas cadastradas no sistema." />

      {alerta && <AlertMessage type={alerta.tipo} message={alerta.msg} />}

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          {editandoId !== null ? 'Editar Pessoa' : 'Nova Pessoa'}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Nome <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              maxLength={200}
              required
              value={form.nome}
              onChange={e => setForm(f => ({ ...f, nome: e.target.value }))}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Nome completo"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Idade <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              min={0}
              max={150}
              required
              value={form.idade || ''}
              onChange={e => setForm(f => ({ ...f, idade: Number(e.target.value) }))}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Idade"
            />
          </div>
        </div>

        <div className="flex gap-2 mt-4">
          <button
            type="submit"
            disabled={carregando}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2 rounded-lg disabled:opacity-50"
          >
            {carregando ? 'Salvando...' : editandoId !== null ? 'Salvar Alterações' : 'Cadastrar'}
          </button>

          {editandoId !== null && (
            <button
              type="button"
              onClick={cancelarEdicao}
              className="text-sm text-gray-600 hover:text-gray-800 px-4 py-2 rounded-lg border"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-gray-600 uppercase text-xs">
            <tr>
              <th className="px-4 py-3 text-left">ID</th>
              <th className="px-4 py-3 text-left">Nome</th>
              <th className="px-4 py-3 text-left">Idade</th>
              <th className="px-4 py-3 text-left">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {pessoas.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-gray-400">
                  Nenhuma pessoa cadastrada.
                </td>
              </tr>
            )}
            {pessoas.map(p => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-gray-500">{p.id}</td>
                <td className="px-4 py-3 font-medium text-gray-800">{p.nome}</td>
                <td className="px-4 py-3 text-gray-600">
                  {p.idade} ano{p.idade !== 1 ? 's' : ''}
                  {p.idade < 18 && (
                    <span className="ml-2 text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full">
                      Menor
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 flex gap-2">
                  <button
                    onClick={() => iniciarEdicao(p)}
                    className="text-blue-600 hover:underline text-xs"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDeletar(p.id, p.nome)}
                    className="text-red-500 hover:underline text-xs"
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

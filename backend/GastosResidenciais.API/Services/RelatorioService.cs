using GastosResidenciais.API.Data;
using GastosResidenciais.API.DTOs;
using GastosResidenciais.API.Models;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.API.Services;

public class RelatorioService(AppDbContext db) : IRelatorioService
{
    private static IEnumerable<Transacao> FiltrarPorPeriodo(
        IEnumerable<Transacao> transacoes, DateTime? dataInicio, DateTime? dataFim)
    {
        if (dataInicio.HasValue)
            transacoes = transacoes.Where(t => t.Data >= dataInicio.Value);
        if (dataFim.HasValue)
            transacoes = transacoes.Where(t => t.Data <= dataFim.Value);
        return transacoes;
    }

    public async Task<RelatorioPorPessoa> TotaisPorPessoaAsync(DateTime? dataInicio = null, DateTime? dataFim = null)
    {
        var pessoas = await db.Pessoas
            .AsNoTracking()
            .Include(p => p.Transacoes)
            .ToListAsync();

        var totaisPorPessoa = pessoas.Select(p =>
        {
            var transacoesFiltradas = FiltrarPorPeriodo(p.Transacoes, dataInicio, dataFim);

            var receitas = transacoesFiltradas
                .Where(t => t.Tipo == TipoTransacao.Receita)
                .Sum(t => t.Valor);

            var despesas = transacoesFiltradas
                .Where(t => t.Tipo == TipoTransacao.Despesa)
                .Sum(t => t.Valor);

            return new TotalPorPessoa(p.Id, p.Nome, p.Idade, receitas, despesas, receitas - despesas);
        }).ToList();

        var totalGeralReceitas = totaisPorPessoa.Sum(t => t.TotalReceitas);
        var totalGeralDespesas = totaisPorPessoa.Sum(t => t.TotalDespesas);

        return new RelatorioPorPessoa(totaisPorPessoa, totalGeralReceitas, totalGeralDespesas,
            totalGeralReceitas - totalGeralDespesas);
    }

    public async Task<RelatorioPorCategoria> TotaisPorCategoriaAsync(DateTime? dataInicio = null, DateTime? dataFim = null)
    {
        var categorias = await db.Categorias
            .AsNoTracking()
            .Include(c => c.Transacoes)
            .ToListAsync();

        var totaisPorCategoria = categorias.Select(c =>
        {
            var transacoesFiltradas = FiltrarPorPeriodo(c.Transacoes, dataInicio, dataFim);

            var receitas = transacoesFiltradas
                .Where(t => t.Tipo == TipoTransacao.Receita)
                .Sum(t => t.Valor);

            var despesas = transacoesFiltradas
                .Where(t => t.Tipo == TipoTransacao.Despesa)
                .Sum(t => t.Valor);

            return new TotalPorCategoria(c.Id, c.Descricao, c.Finalidade.ToString(),
                receitas, despesas, receitas - despesas);
        }).ToList();

        var totalGeralReceitas = totaisPorCategoria.Sum(t => t.TotalReceitas);
        var totalGeralDespesas = totaisPorCategoria.Sum(t => t.TotalDespesas);

        return new RelatorioPorCategoria(totaisPorCategoria, totalGeralReceitas, totalGeralDespesas,
            totalGeralReceitas - totalGeralDespesas);
    }
}

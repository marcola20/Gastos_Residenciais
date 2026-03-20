using GastosResidenciais.API.Data;
using GastosResidenciais.API.DTOs;
using GastosResidenciais.API.Models;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.API.Services;

public class TransacaoService(AppDbContext db) : ITransacaoService
{
    public async Task<IEnumerable<TransacaoResponse>> ListarAsync()
    {
        return await db.Transacoes
            .AsNoTracking()
            .Include(t => t.Categoria)
            .Include(t => t.Pessoa)
            .Select(t => new TransacaoResponse(
                t.Id,
                t.Descricao,
                t.Valor,
                t.Tipo,
                t.Data,
                t.CategoriaId,
                t.Categoria.Descricao,
                t.PessoaId,
                t.Pessoa.Nome
            ))
            .ToListAsync();
    }

    public async Task<TransacaoResponse?> ObterPorIdAsync(int id)
    {
        var t = await db.Transacoes
            .Include(t => t.Categoria)
            .Include(t => t.Pessoa)
            .FirstOrDefaultAsync(t => t.Id == id);

        if (t is null) return null;

        return new TransacaoResponse(t.Id, t.Descricao, t.Valor, t.Tipo, t.Data,
            t.CategoriaId, t.Categoria.Descricao, t.PessoaId, t.Pessoa.Nome);
    }

    public async Task<(TransacaoResponse? Transacao, string? Erro)> CriarAsync(TransacaoRequest dto)
    {
        var pessoa = await db.Pessoas.FindAsync(dto.PessoaId);
        if (pessoa is null)
            return (null, "Pessoa não encontrada.");

        if (pessoa.Idade < 18 && dto.Tipo == TipoTransacao.Receita)
            return (null, "Menores de 18 anos não podem registrar receitas.");

        var categoria = await db.Categorias.FindAsync(dto.CategoriaId);
        if (categoria is null)
            return (null, "Categoria não encontrada.");

        var categoriaAceitaTipo = categoria.Finalidade == FinalidadeCategoria.Ambas
            || (categoria.Finalidade == FinalidadeCategoria.Despesa && dto.Tipo == TipoTransacao.Despesa)
            || (categoria.Finalidade == FinalidadeCategoria.Receita && dto.Tipo == TipoTransacao.Receita);

        if (!categoriaAceitaTipo)
            return (null, $"A categoria '{categoria.Descricao}' não é compatível com o tipo '{dto.Tipo}'.");

        var transacao = new Transacao
        {
            Descricao = dto.Descricao,
            Valor = dto.Valor,
            Tipo = dto.Tipo,
            Data = dto.Data,
            CategoriaId = dto.CategoriaId,
            PessoaId = dto.PessoaId
        };

        db.Transacoes.Add(transacao);
        await db.SaveChangesAsync();

        return (new TransacaoResponse(
            transacao.Id, transacao.Descricao, transacao.Valor, transacao.Tipo, transacao.Data,
            transacao.CategoriaId, categoria.Descricao, transacao.PessoaId, pessoa.Nome
        ), null);
    }
}

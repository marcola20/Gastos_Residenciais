using GastosResidenciais.API.Data;
using GastosResidenciais.API.DTOs;
using GastosResidenciais.API.Models;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.API.Services;

public class PessoaService(AppDbContext db) : IPessoaService
{
    public async Task<IEnumerable<PessoaResponse>> ListarAsync()
    {
        return await db.Pessoas
            .AsNoTracking()
            .Select(p => new PessoaResponse(p.Id, p.Nome, p.Idade))
            .ToListAsync();
    }

    public async Task<PessoaResponse?> ObterPorIdAsync(int id)
    {
        var pessoa = await db.Pessoas.FindAsync(id);
        return pessoa is null ? null : new PessoaResponse(pessoa.Id, pessoa.Nome, pessoa.Idade);
    }

    public async Task<PessoaResponse> CriarAsync(PessoaRequest dto)
    {
        var pessoa = new Pessoa { Nome = dto.Nome, Idade = dto.Idade };
        db.Pessoas.Add(pessoa);
        await db.SaveChangesAsync();
        return new PessoaResponse(pessoa.Id, pessoa.Nome, pessoa.Idade);
    }

    public async Task<PessoaResponse?> AtualizarAsync(int id, PessoaRequest dto)
    {
        var pessoa = await db.Pessoas.FindAsync(id);
        if (pessoa is null) return null;

        pessoa.Nome = dto.Nome;
        pessoa.Idade = dto.Idade;
        await db.SaveChangesAsync();

        return new PessoaResponse(pessoa.Id, pessoa.Nome, pessoa.Idade);
    }

    public async Task<bool> DeletarAsync(int id)
    {
        var pessoa = await db.Pessoas.FindAsync(id);
        if (pessoa is null) return false;

        db.Pessoas.Remove(pessoa);
        await db.SaveChangesAsync();
        return true;
    }
}

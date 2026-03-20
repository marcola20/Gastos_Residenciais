using GastosResidenciais.API.Data;
using GastosResidenciais.API.DTOs;
using GastosResidenciais.API.Models;
using Microsoft.EntityFrameworkCore;

namespace GastosResidenciais.API.Services;

public class CategoriaService(AppDbContext db) : ICategoriaService
{
    public async Task<IEnumerable<CategoriaResponse>> ListarAsync()
    {
        return await db.Categorias
            .AsNoTracking()
            .Select(c => new CategoriaResponse(c.Id, c.Descricao, c.Finalidade))
            .ToListAsync();
    }

    public async Task<CategoriaResponse?> ObterPorIdAsync(int id)
    {
        var categoria = await db.Categorias.FindAsync(id);
        return categoria is null ? null : new CategoriaResponse(categoria.Id, categoria.Descricao, categoria.Finalidade);
    }

    public async Task<CategoriaResponse> CriarAsync(CategoriaRequest dto)
    {
        var categoria = new Categoria { Descricao = dto.Descricao, Finalidade = dto.Finalidade };
        db.Categorias.Add(categoria);
        await db.SaveChangesAsync();
        return new CategoriaResponse(categoria.Id, categoria.Descricao, categoria.Finalidade);
    }
}

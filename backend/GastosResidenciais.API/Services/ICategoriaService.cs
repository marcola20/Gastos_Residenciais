using GastosResidenciais.API.DTOs;

namespace GastosResidenciais.API.Services;

public interface ICategoriaService
{
    Task<IEnumerable<CategoriaResponse>> ListarAsync();
    Task<CategoriaResponse?> ObterPorIdAsync(int id);
    Task<CategoriaResponse> CriarAsync(CategoriaRequest dto);
}

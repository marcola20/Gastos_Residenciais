using GastosResidenciais.API.DTOs;

namespace GastosResidenciais.API.Services;

public interface IPessoaService
{
    Task<IEnumerable<PessoaResponse>> ListarAsync();
    Task<PessoaResponse?> ObterPorIdAsync(int id);
    Task<PessoaResponse> CriarAsync(PessoaRequest dto);
    Task<PessoaResponse?> AtualizarAsync(int id, PessoaRequest dto);
    Task<bool> DeletarAsync(int id);
}

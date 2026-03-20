using GastosResidenciais.API.DTOs;

namespace GastosResidenciais.API.Services;

public interface ITransacaoService
{
    Task<IEnumerable<TransacaoResponse>> ListarAsync();
    Task<TransacaoResponse?> ObterPorIdAsync(int id);
    Task<(TransacaoResponse? Transacao, string? Erro)> CriarAsync(TransacaoRequest dto);
}

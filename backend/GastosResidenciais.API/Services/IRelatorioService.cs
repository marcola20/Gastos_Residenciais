using GastosResidenciais.API.DTOs;

namespace GastosResidenciais.API.Services;

public interface IRelatorioService
{
    Task<RelatorioPorPessoa> TotaisPorPessoaAsync(DateTime? dataInicio = null, DateTime? dataFim = null);
    Task<RelatorioPorCategoria> TotaisPorCategoriaAsync(DateTime? dataInicio = null, DateTime? dataFim = null);
}

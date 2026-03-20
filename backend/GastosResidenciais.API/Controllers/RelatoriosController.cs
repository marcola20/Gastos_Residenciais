using GastosResidenciais.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace GastosResidenciais.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RelatoriosController(IRelatorioService relatorioService) : ControllerBase
{
    [HttpGet("por-pessoa")]
    public async Task<IActionResult> TotaisPorPessoa(
        [FromQuery] DateTime? dataInicio, [FromQuery] DateTime? dataFim)
    {
        var relatorio = await relatorioService.TotaisPorPessoaAsync(dataInicio, dataFim);
        return Ok(relatorio);
    }

    [HttpGet("por-categoria")]
    public async Task<IActionResult> TotaisPorCategoria(
        [FromQuery] DateTime? dataInicio, [FromQuery] DateTime? dataFim)
    {
        var relatorio = await relatorioService.TotaisPorCategoriaAsync(dataInicio, dataFim);
        return Ok(relatorio);
    }
}

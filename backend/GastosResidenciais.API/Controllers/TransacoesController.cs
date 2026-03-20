using GastosResidenciais.API.DTOs;
using GastosResidenciais.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace GastosResidenciais.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TransacoesController(ITransacaoService transacaoService) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> Listar()
    {
        var transacoes = await transacaoService.ListarAsync();
        return Ok(transacoes);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> ObterPorId(int id)
    {
        var transacao = await transacaoService.ObterPorIdAsync(id);
        return transacao is null ? NotFound() : Ok(transacao);
    }

    [HttpPost]
    public async Task<IActionResult> Criar([FromBody] TransacaoRequest dto)
    {
        var (transacao, erro) = await transacaoService.CriarAsync(dto);

        if (erro is not null)
            return BadRequest(new { mensagem = erro });

        return CreatedAtAction(nameof(ObterPorId), new { id = transacao!.Id }, transacao);
    }
}

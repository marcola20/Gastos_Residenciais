using GastosResidenciais.API.DTOs;
using GastosResidenciais.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace GastosResidenciais.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PessoasController(IPessoaService pessoaService) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> Listar()
    {
        var pessoas = await pessoaService.ListarAsync();
        return Ok(pessoas);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> ObterPorId(int id)
    {
        var pessoa = await pessoaService.ObterPorIdAsync(id);
        return pessoa is null ? NotFound() : Ok(pessoa);
    }

    [HttpPost]
    public async Task<IActionResult> Criar([FromBody] PessoaRequest dto)
    {
        var pessoa = await pessoaService.CriarAsync(dto);
        return CreatedAtAction(nameof(ObterPorId), new { id = pessoa.Id }, pessoa);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Atualizar(int id, [FromBody] PessoaRequest dto)
    {
        var pessoa = await pessoaService.AtualizarAsync(id, dto);
        return pessoa is null ? NotFound() : Ok(pessoa);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Deletar(int id)
    {
        var removido = await pessoaService.DeletarAsync(id);
        return removido ? NoContent() : NotFound();
    }
}

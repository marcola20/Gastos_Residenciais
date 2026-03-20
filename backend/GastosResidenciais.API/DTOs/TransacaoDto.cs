using System.ComponentModel.DataAnnotations;
using GastosResidenciais.API.Models;

namespace GastosResidenciais.API.DTOs;

public record TransacaoResponse(
    int Id,
    string Descricao,
    decimal Valor,
    TipoTransacao Tipo,
    DateTime Data,
    int CategoriaId,
    string CategoriaDescricao,
    int PessoaId,
    string PessoaNome
);

public record TransacaoRequest(
    [Required, MaxLength(400)] string Descricao,
    [Required, Range(0.01, double.MaxValue, ErrorMessage = "O valor deve ser positivo.")] decimal Valor,
    [Required] TipoTransacao Tipo,
    [Required] DateTime Data,
    [Required] int CategoriaId,
    [Required] int PessoaId
);

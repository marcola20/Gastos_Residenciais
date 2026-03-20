using System.ComponentModel.DataAnnotations;

namespace GastosResidenciais.API.DTOs;

public record PessoaResponse(int Id, string Nome, int Idade);

public record PessoaRequest(
    [Required, MaxLength(200)] string Nome,
    [Required, Range(0, 150)] int Idade
);

using System.ComponentModel.DataAnnotations;
using GastosResidenciais.API.Models;

namespace GastosResidenciais.API.DTOs;

public record CategoriaResponse(int Id, string Descricao, FinalidadeCategoria Finalidade);

public record CategoriaRequest(
    [Required, MaxLength(400)] string Descricao,
    [Required] FinalidadeCategoria Finalidade
);

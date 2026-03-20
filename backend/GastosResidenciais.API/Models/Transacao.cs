using System.ComponentModel.DataAnnotations;

namespace GastosResidenciais.API.Models;

public enum TipoTransacao
{
    Despesa = 1,
    Receita = 2
}

public class Transacao
{
    public int Id { get; set; }

    [Required]
    [MaxLength(400)]
    public string Descricao { get; set; } = string.Empty;

    [Required]
    [Range(0.01, double.MaxValue, ErrorMessage = "O valor deve ser positivo.")]
    public decimal Valor { get; set; }

    [Required]
    public TipoTransacao Tipo { get; set; }

    [Required]
    public DateTime Data { get; set; }

    [Required]
    public int CategoriaId { get; set; }

    public Categoria Categoria { get; set; } = null!;

    [Required]
    public int PessoaId { get; set; }

    public Pessoa Pessoa { get; set; } = null!;
}

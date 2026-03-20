namespace GastosResidenciais.API.DTOs;

public record TotalPorPessoa(
    int PessoaId,
    string PessoaNome,
    int PessoaIdade,
    decimal TotalReceitas,
    decimal TotalDespesas,
    decimal Saldo
);

public record RelatorioPorPessoa(
    IEnumerable<TotalPorPessoa> Pessoas,
    decimal TotalGeralReceitas,
    decimal TotalGeralDespesas,
    decimal SaldoLiquido
);

public record TotalPorCategoria(
    int CategoriaId,
    string CategoriaDescricao,
    string Finalidade,
    decimal TotalReceitas,
    decimal TotalDespesas,
    decimal Saldo
);

public record RelatorioPorCategoria(
    IEnumerable<TotalPorCategoria> Categorias,
    decimal TotalGeralReceitas,
    decimal TotalGeralDespesas,
    decimal SaldoLiquido
);

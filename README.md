# Gastos Residenciais

Desafio técnico de gastos residenciais. Consiste em um sistema de controle de gastos residenciais separado entre Web API e front-end.

## Tecnologias

| Camada       | Tecnologia                               |
|--------------|------------------------------------------|
| Back-end     | C# / ASP.NET Core 8, EF Core 8, SQLite  |
| Front-end    | React 18, TypeScript, Vite, Tailwind CSS |
| Persistência | SQLite (arquivo `gastos.db`)             |

## Como Executar

### Back-end

```bash
cd backend/GastosResidenciais.API
dotnet run
```

O banco SQLite é criado e migrado automaticamente na primeira execução.

### Front-end

```bash
cd frontend
npm install
npm run dev
```

O frontend roda em `http://localhost:5173`.

## Regras de Negócio

- **Exclusão de pessoa**: remove em cascata todas as suas transações.
- **Menores de 18 anos**: só podem registrar transações do tipo Despesa.
- **Compatibilidade de categoria**: a finalidade da categoria deve ser compatível com o tipo da transação (Despesa, Receita ou Ambas).

## Recursos Adicionais

Além do que foi solicitado no desafio, foram implementados:

- **Dashboard com gráficos**: tela inicial com cards de resumo (receitas, despesas, saldo) e gráficos interativos de pizza e barras usando Recharts.
- **Relatório por categoria**: consulta de totais agrupados por categoria com total geral ao final.
- **Data nas transações**: cada transação possui uma data, permitindo rastreamento temporal.
- **Filtro por período**: os relatórios aceitam filtro por data de início e fim, tanto na tabela quanto nos gráficos.

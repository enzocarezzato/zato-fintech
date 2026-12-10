# Testes de API com Postman

Testes automatizados da API REST da Zato, escritos em JavaScript com `pm.test` no Postman.

**Resultado no Collection Runner:** 25 requisições, 42 testes, 42 passando.

## O que é testado

| Pasta | Requisições | Testes | Cenários |
|---|---|---|---|
| Usuarios | 8 | 13 | criar, listar, buscar por id, atualizar, buscar e atualizar usuário inexistente (404), excluir usuário com dados vinculados, criar com e-mail já cadastrado |
| Contas | 4 | 6 | criar, listar, conta inexistente (404), excluir conta com transações |
| Transacoes | 3 | 6 | criar, listar, tipo de transação inválido (400) |
| Metas | 2 | 4 | criar, listar |
| Desejos | 5 | 8 | criar, listar, prioridade inválida (400), excluir (204), excluir inexistente (404) |
| Login | 3 | 5 | login válido (200), senha errada (401), e-mail inexistente (401) |

## Práticas aplicadas

- **Caminho feliz e caminho triste:** cada recurso tem testes de sucesso e de erro (dados inválidos, recurso inexistente, login recusado).
- **Dados de teste próprios:** o e-mail do usuário é gerado a cada execução (`Date.now()`), então os testes podem rodar várias vezes sem conflito.
- **Variáveis encadeadas:** os ids criados (`usuarioId`, `contaId`, `transacaoId`, `metaId`, `desejoId`) são guardados como variáveis da collection e usados nas requisições seguintes, sem ids fixos.
- **Segurança:** testes garantem que a senha nunca aparece nas respostas da API. No login, senha errada e e-mail inexistente devolvem o mesmo status (401), para não revelar quais e-mails estão cadastrados.
- **Um motivo só para falhar:** cada teste negativo tem só um dado errado.

## Como rodar

1. Suba o back-end da Zato (`http://localhost:8080`).
2. No Postman, importe os arquivos `Zato_API.postman_collection.json` e `Local.postman_environment.json` desta pasta.
3. Selecione o environment **Local**.
4. Nos três pontinhos da collection **Zato API**, clique em **Run**, desmarque **Stop run if an error occurs** e rode.

A ordem das pastas importa: Usuarios cria o usuário que as outras pastas usam.

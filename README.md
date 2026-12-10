# 💚 Zato — Fintech de Finanças Pessoais

> "Controle seu dinheiro, conquiste seus objetivos."

A Zato é um projeto que uso para estudar e praticar todas as etapas do desenvolvimento de software. Conforme avanço no curso de Análise e Desenvolvimento de Sistemas da FIAP, aprendo cada técnica e framework nas aulas e aplico diretamente aqui.

O projeto em si é uma fintech: um assistente financeiro pessoal que ajuda o usuário a registrar transações, gerenciar contas bancárias, definir metas e controlar uma lista de desejos com base em horas de trabalho.

![Dashboard Zato](https://raw.githubusercontent.com/enzocarezzato/zato-fintech/main/preview.png)

---

## 🚀 Tecnologias

| Camada     | Tecnologia                                        |
|------------|---------------------------------------------------|
| Backend    | Java 21 · Spring Boot 3.3.5 · Maven               |
| Banco      | Oracle (instância da FIAP)                        |
| Frontend   | React 19 · TypeScript · Vite · React Router       |
| Testes     | Postman e Insomnia (API) · Cypress E2E *(em breve)* |
| Estilo     | CSS próprio · Fonte Inter · Verde `#047857`       |

---

## 📁 Estrutura do repositório

```
zato-fintech/
├── backend/                                  # API REST em Spring Boot
│   ├── src/
│   │   └── main/
│   │       ├── java/br/com/fiap/zato/
│   │       │   ├── controller/               # Endpoints REST
│   │       │   ├── exception/                # Exceções com o status HTTP de cada erro
│   │       │   ├── model/                    # Entidades JPA
│   │       │   ├── repository/               # Interfaces JpaRepository
│   │       │   ├── service/                  # Regras de negócio
│   │       │   └── ZatoApplication.java
│   │       └── resources/
│   │           └── application.properties.example
│   └── pom.xml
├── docs/
│   ├── sql/
│   │   └── create-tables.sql                 # Script de criação das tabelas e sequences
│   ├── testes-api-insomnia/
│   │   ├── insomnia-collection.yaml          # Collection para importar no Insomnia
│   │   └── *.png                             # Prints de cada teste
│   └── testes-api-postman/
│       ├── Zato_API.postman_collection.json  # 25 requisições com 42 testes automatizados
│       ├── Local.postman_environment.json    # Variável baseUrl (localhost:8080)
│       └── README.md                         # O que é testado e como rodar
├── frontend/                                 # SPA em React + TypeScript (Vite)
│   ├── src/
│   │   ├── components/                       # Layout, Sidebar, PageHeader e formulários
│   │   ├── pages/                            # Uma página para cada rota
│   │   ├── services/                         # Chamadas para a API (fetch)
│   │   ├── types/                            # Formato dos dados de cada entidade
│   │   ├── utils/                            # Formatação de moeda e data
│   │   ├── App.tsx                           # Rotas da aplicação
│   │   └── main.tsx
│   ├── index.html
│   └── package.json
├── index.html                                # Primeira versão do front (HTML + Tailwind)
├── estilo.css
├── preview.png
└── README.md
```

---

## 🗄️ Entidades

Criei 5 entidades no Oracle da FIAP pelo SQL Developer, seguindo o padrão do curso (uma sequence e uma tabela para cada entidade):

| Entidade       | Tabela Oracle       | Descrição                                          |
|----------------|---------------------|----------------------------------------------------|
| Usuario        | T_USUARIO           | Usuário da aplicação, base do login                |
| ContaBancaria  | T_CONTA_BANCARIA    | Contas do usuário (corrente, poupança etc.)        |
| Transacao      | T_TRANSACAO         | Receitas e despesas vinculadas a uma conta         |
| Meta           | T_META              | Objetivos financeiros com prazo e valor-alvo       |
| Desejo         | T_DESEJO            | Lista de desejos com cálculo em horas de trabalho  |

---

## ▶️ Como rodar o backend

### Pré-requisitos

- Java 21 (uso o Eclipse Temurin)
- IntelliJ IDEA (já vem com Maven embutido)
- Acesso à instância Oracle da FIAP

### 1. Clone o repositório

```bash
git clone https://github.com/enzocarezzato/zato-fintech.git
cd zato-fintech
```

### 2. Crie as tabelas no Oracle

Abra o arquivo `docs/sql/create-tables.sql` no SQL Developer, conectado na instância da FIAP, e execute como script (F5). Ele cria as 5 sequences e as 5 tabelas.

### 3. Configure a conexão com o banco

O arquivo com as credenciais não fica no repositório. Dentro de `backend/src/main/resources/`, faça uma cópia do `application.properties.example`, renomeie para `application.properties` e preencha com o seu RM e a sua senha:

```properties
spring.datasource.url=jdbc:oracle:thin:@oracle.fiap.com.br:1521:ORCL
spring.datasource.username=SEU_RM
spring.datasource.password=SUA_SENHA
```

### 4. Execute

Abra a pasta `backend/` no IntelliJ como projeto Maven e clique em **Run** na classe `ZatoApplication`.

A API sobe em `http://localhost:8080`.

---

## 💻 Como rodar o frontend

### Pré-requisitos

- Node.js 24 (com o npm)
- O backend rodando em `http://localhost:8080`

### 1. Instale as dependências

Dentro da pasta `frontend/`:

```bash
cd frontend
npm install
```

> No PowerShell do Windows, se aparecer um erro de execução de scripts, use `npm.cmd install` e `npm.cmd run dev`, ou rode os comandos no Prompt de Comando (cmd).

### 2. Execute

```bash
npm run dev
```

O front abre em `http://localhost:5173`.

### 3. Entre com o usuário de teste

| Campo  | Valor           |
|--------|-----------------|
| E-mail | `enzo@zato.com` |
| Senha  | `123456`        |

Se o banco estiver vazio, crie esse usuário antes com um `POST /api/usuarios` (pelo Insomnia), usando o body da seção [`/api/usuarios`](#apiusuarios).

---

## 🖥️ Telas do front-end

| Rota          | Tela              | O que faz                                                            |
|---------------|-------------------|----------------------------------------------------------------------|
| `/login`      | Login             | Entra com e-mail e senha pela API e guarda o usuário no navegador    |
| `/`           | Dashboard         | Boas-vindas e atalhos para as outras telas                           |
| `/contas`     | Contas Bancárias  | CRUD completo das contas                                             |
| `/transacoes` | Transações        | CRUD completo, com totais de receitas, despesas e saldo              |
| `/metas`      | Metas             | CRUD completo, com barra de progresso de cada meta                   |
| qualquer outra| Página de erro    | Página 404 personalizada                                             |

Como funciona por dentro:

- **Rotas (SPA):** uso o React Router. As telas internas ficam dentro do componente `Layout`, que mostra a sidebar e redireciona para o login quem não entrou.
- **Componentes e props:** o `PageHeader` recebe título e subtítulo, e cada formulário (`ContaForm`, `TransacaoForm`, `MetaForm`) recebe os dados para editar e as funções `onSalvar` e `onCancelar`. O mesmo formulário serve para criar e para editar.
- **Hooks:** `useState` guarda os dados de cada tela e `useEffect` busca os dados na API quando a página abre. Também uso `useNavigate` para trocar de tela depois do login e do logout.
- **Mensagens:** os erros que a API devolve (por exemplo, o 409 ao excluir uma conta com transações) aparecem na tela, e cada ação que dá certo mostra uma mensagem de sucesso que some sozinha.

---

## 🔌 Endpoints da API

Cada entidade tem o CRUD completo:

| Método | Rota                  | Status de sucesso | Quando não encontra |
|--------|-----------------------|-------------------|---------------------|
| GET    | `/api/{recurso}`      | 200 OK            | —                   |
| GET    | `/api/{recurso}/{id}` | 200 OK            | 404 Not Found       |
| POST   | `/api/{recurso}`      | 201 Created       | —                   |
| PUT    | `/api/{recurso}/{id}` | 200 OK            | 404 Not Found       |
| DELETE | `/api/{recurso}/{id}` | 204 No Content    | 404 Not Found       |

Quando os dados são inválidos (por exemplo, um tipo de transação que não existe), a API devolve **400 Bad Request**. Ao tentar excluir um registro que ainda tem outros ligados a ele, devolve **409 Conflict**. Nos dois casos, o campo `message` da resposta explica o motivo.

Recursos: `usuarios`, `contas`, `transacoes`, `metas` e `desejos`. Abaixo está o body esperado no POST e no PUT de cada um.

### `POST /api/usuarios/login`

Recebe o e-mail e a senha e devolve **200 OK** com os dados do usuário, ou **401 Unauthorized** se o e-mail ou a senha estiverem errados. A resposta é a mesma nos dois casos de erro, para não revelar quais e-mails estão cadastrados.

```json
{
  "email": "enzo@zato.com",
  "senha": "123456"
}
```

A senha nunca é devolvida nas respostas da API: ela só entra (no cadastro e no login).

### `/api/usuarios`

```json
{
  "nome": "Enzo Teste",
  "email": "enzo@zato.com",
  "senha": "123456",
  "dataCadastro": "2026-10-23"
}
```

### `/api/contas`

```json
{
  "nomeBanco": "Nubank",
  "tipoConta": "Corrente",
  "saldo": 1500.00,
  "cor": "#534AB7",
  "usuario": { "id": 1 }
}
```

### `/api/transacoes`

O `tipo` aceita `RECEITA` ou `DESPESA`.

```json
{
  "descricao": "Salário",
  "valor": 3500.00,
  "tipo": "RECEITA",
  "dataTransacao": "2026-10-23",
  "categoria": "Salário",
  "contaBancaria": { "id": 1 }
}
```

### `/api/metas`

```json
{
  "nome": "Viagem para Europa",
  "valorObjetivo": 15000.00,
  "valorAtual": 2000.00,
  "dataPrazo": "2027-06-01",
  "status": "em andamento",
  "usuario": { "id": 1 }
}
```

### `/api/desejos`

A `prioridade` aceita `ALTA`, `MEDIA` ou `BAIXA`.

```json
{
  "nomeProduto": "Headphone Sony WH-1000XM5",
  "valorEstimado": 1899.00,
  "link": "https://www.amazon.com.br/...",
  "prioridade": "ALTA",
  "usuario": { "id": 1 }
}
```

---

## 🧪 Testes de API (Insomnia)

Testei todos os endpoints no Insomnia, incluindo cenários negativos (id inexistente e dados inválidos). A collection está em `docs/testes-api-insomnia/insomnia-collection.yaml` e pode ser importada no Insomnia (**Import** > arquivo). Os prints de cada teste estão na mesma pasta.

| # | Teste | Esperado | Resultado |
|---|-------|----------|-----------|
| 01 | Criar usuário | 201 | ✅ 201 |
| 02 | Listar usuários | 200 | ✅ 200 |
| 03 | Buscar usuário por id | 200 | ✅ 200 |
| 04 | Buscar usuário inexistente | 404 | ✅ 404 |
| 05 | Criar conta | 201 | ✅ 201 |
| 06 | Listar contas | 200 | ✅ 200 |
| 07 | Buscar conta inexistente | 404 | ✅ 404 |
| 08 | Criar transação | 201 | ✅ 201 |
| 09 | Listar transações | 200 | ✅ 200 |
| 10 | Criar transação com tipo inválido | 400 | ✅ 400 (era 500, corrigido) |
| 11 | Criar meta | 201 | ✅ 201 |
| 12 | Listar metas | 200 | ✅ 200 |
| 13 | Criar desejo | 201 | ✅ 201 |
| 14 | Listar desejos | 200 | ✅ 200 |
| 15 | Criar desejo com prioridade inválida | 400 | ✅ 400 (era 500, corrigido) |
| 16 | Atualizar usuário | 200 | ✅ 200 |
| 17 | Atualizar usuário inexistente | 404 | ✅ 404 |
| 18 | Excluir desejo | 204 | ✅ 204 |
| 19 | Excluir desejo inexistente | 404 | ✅ 404 |
| 20 | Excluir usuário com dados vinculados | 409 | ✅ 409 (era 500, corrigido) |
| 21 | Excluir conta com transações | 409 | ✅ 409 |
| 22 | Login com dados corretos | 200 | ✅ 200, sem a senha na resposta |
| 23 | Login com senha errada | 401 | ✅ 401 |
| 24 | Login com e-mail inexistente | 401 | ✅ 401 |
| 25 | Criar usuário com e-mail repetido | 400 | ✅ 400 |
| 26 | Listar usuários depois do ajuste da senha | 200 | ✅ 200, sem a senha na resposta |

**Todos os 26 testes passam.**

### Bugs encontrados e corrigidos

Na primeira rodada, 3 testes negativos devolviam **500 Internal Server Error**. Os três tinham a mesma causa: a API mandava os dados direto para o Oracle, e quando o banco recusava (pela regra `CHECK` ou pela chave estrangeira) o erro chegava sem tratamento. Lendo o código, encontrei um quarto caso igual (excluir conta com transações), que virou o teste 21.

Para corrigir, criei duas exceções na pasta `exception/`, cada uma marcada com `@ResponseStatus`:

- `DadoInvalidoException` → **400 Bad Request**: o service confere o tipo da transação e a prioridade do desejo antes de salvar
- `RegistroVinculadoException` → **409 Conflict**: o service trata a recusa do banco ao excluir um registro que ainda tem outros ligados a ele

Agora a resposta também explica o motivo, por exemplo: `"message": "Tipo inválido. Use RECEITA ou DESPESA."`. Os prints de antes (`*-500-bug.png`) e de depois (`*-corrigido.png`) estão na pasta dos testes.

---

## 🤖 Testes automatizados de API (Postman)

Depois dos testes manuais no Insomnia, recriei os cenários no Postman com **testes automatizados** escritos em JavaScript (`pm.test`). Em vez de conferir cada resposta no olho, cada requisição verifica sozinha o status, os dados devolvidos e se a senha não aparece na resposta.

**Resultado no Collection Runner: 25 requisições, 42 testes, 42 passando.**

O que pratiquei:

- **Teste de regressão:** a collection inteira roda com um clique no Runner, então toda mudança no backend pode ser conferida em segundos.
- **Dados de teste próprios:** o e-mail do usuário é gerado a cada execução, então os testes podem rodar quantas vezes for preciso.
- **Variáveis encadeadas:** os ids criados (usuário, conta, transação, meta e desejo) são guardados e usados nas requisições seguintes, sem ids fixos.
- **Segurança no login:** senha errada e e-mail inexistente devolvem o mesmo **401**, para não revelar quais e-mails estão cadastrados.

A collection e o passo a passo para rodar estão em [`docs/testes-api-postman`](docs/testes-api-postman).

---

## ✅ Status do projeto

- [x] Protótipo no Figma (5 telas desktop)
- [x] Modelagem do banco de dados (5 entidades)
- [x] Tabelas e sequences criadas no Oracle da FIAP
- [x] Backend Spring Boot com CRUD completo (5 entidades)
- [x] Conexão com Oracle validada
- [x] Testes de API documentados (Insomnia)
- [x] Testes automatizados de API com Postman (42 testes)
- [x] Tratar erros de validação (400 e 409 no lugar de 500)
- [x] Endpoint de login (sem devolver a senha nas respostas)
- [x] Frontend em React (Vite + React Router)
- [x] Telas: Login, Dashboard, Contas, Transações, Metas e Erro 404
- [x] CRUD de Contas, Transações e Metas ligado na API
- [x] README de entrega com usuário de teste
- [ ] Tela da Lista de Desejos
- [ ] Testes E2E com Cypress

---

## 👤 Autor

**Enzo André Carezzato Brossi**
Estudante de Análise e Desenvolvimento de Sistemas — FIAP (2026)

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/enzo-brossi)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/enzocarezzato)

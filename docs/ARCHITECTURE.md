# SkillSwap — Arquitetura alvo e Design System

Stack: **Vite + React 18 + TypeScript (strict) + React Router 7 + Firebase 13 (modular)**.
Estilo: **CSS Modules + CSS custom properties (tokens)**, sem biblioteca de UI.

## 1. Estrutura de pastas

Organização **por feature** (domínio), com uma camada compartilhada pequena.

```
src/
├── main.tsx                 # bootstrap (providers + router)
├── app/
│   ├── App.tsx              # providers globais (Auth, Toast) + rotas
│   ├── routes.tsx           # árvore de rotas e guards
│   └── paths.ts             # constantes de rota (única fonte de verdade)
├── assets/img/              # logo e imagens
├── styles/
│   ├── tokens.css           # design tokens (cores, espaçamento, raio, glow)
│   └── global.css           # reset + estilos base
├── lib/
│   ├── firebase.ts          # initializeApp, auth, db, storage
│   └── collections.ts       # nomes das coleções Firestore
├── components/
│   ├── ui/                  # Button, Field, Panel, PageTitle, StateMessage, Toast
│   └── layout/              # Navbar, AppShell (área logada), AuthShell (login/cadastro)
├── hooks/                   # hooks genéricos (useAsync)
├── utils/                   # funções puras (format, validators)
└── features/
    ├── auth/                # AuthContext, authService, guards, pages
    ├── jobs/                # vagas: types, service, components, pages
    ├── applications/        # candidaturas (candidatar, aceitar, excluir, guardar)
    ├── curriculum/          # currículo: form e visualização
    ├── profile/             # perfil de usuário e empresa
    └── notifications/       # notificações do usuário
```

Cada feature segue o mesmo molde (só cria o que usa):

```
features/<nome>/
├── types.ts          # tipos de domínio
├── <nome>Service.ts  # acesso ao Firestore (único lugar que fala com o SDK)
├── components/       # componentes específicos da feature
└── pages/            # componentes ligados a rota (sufixo Page)
```

### Regras de dependência

```
pages ──► components ──► components/ui
  │            │
  └──► service ──► lib/firebase
```

- `components/ui` e `utils` **não importam** de `features/`.
- **Só `*Service.ts` importa `firebase/*`** (exceto `lib/firebase.ts` e `AuthContext`).
  Páginas nunca chamam o SDK direto.
- Features podem importar `types` e `components` de outra feature só pelo
  que ela exporta (ex.: `jobs` usa `CurriculumView` de `curriculum`). Evitar ciclos.

## 2. Convenções

| Item | Convenção |
|---|---|
| Componentes / páginas | `PascalCase.tsx`; páginas terminam em `Page` |
| Estilos | `Componente.module.css` ao lado do componente; classes em `camelCase` |
| Services / hooks / utils | `camelCase.ts`; hooks começam com `use` |
| Tipos | `interface` para objetos, `type` para unions; sem `any` |
| Exports | **named exports** (exceto nada precisa de default) |
| Imports | alias `@/` → `src/` |
| Rotas | sempre via `paths.ts`, nunca string solta |
| Feedback ao usuário | `useToast()` — não usar `alert()` |
| Dados do Firestore | convertidos para tipos camelCase no service; a UI nunca vê o formato legado |
| HTML dinâmico | sempre JSX (escapado); proibido `dangerouslySetInnerHTML` |
| Idioma | UI e mensagens em pt-BR; identificadores de código em inglês |

### Modelo de dados (Firestore — mantido, compatível com dados existentes)

| Coleção | ID do doc | Campos |
|---|---|---|
| `Usuário` | uid | cpf, data_nascimento, email, nome, telefone, areaAtuacao?, localizacao?, foto? |
| `Empresa` | uid | cnpj, data_fundacao, email, nome, telefone, areaAtuacao?, localizacao?, logo? |
| `Vagas` | auto | Titulo, Area, Beneficios[], Descricao, Exigencias[], Forma_Trabalho, Localizacao, Salario, EmpresaID, Data_Publicacao |
| `Curriculo` | uid do usuário | Nome, Endereco, DataNascimento, EstadoCivil, Sexo, Formacao[5], HorarioLetivo, Experiencia, PdfLink, Data_Atualizacao |
| `Candidatura` | auto | Id_Usuario, Id_Vaga, DataCandidatura, status?, dataAceitacao? |
| `Notificacoes` | uid do usuário | notificacoes[]: { mensagem, vagaId, data, lida } |
| `CurriculosSalvos` | auto | usuarioId, vagaId |

### Rotas

| Rota | Quem | Página |
|---|---|---|
| `/` | público | Splash (3 s → login) |
| `/login`, `/cadastro`, `/recuperar-acesso` | público | Auth |
| `/vagas`, `/vagas/:jobId` | usuário | Feed e detalhe da vaga |
| `/vagas/:jobId/candidatar` | usuário | Currículo + candidatura |
| `/curriculo` | usuário | Editar currículo |
| `/pesquisa`, `/notificacoes` | usuário | Busca / notificações |
| `/perfil`, `/perfil/editar` | usuário | Perfil |
| `/empresa/curriculos` | empresa | Vagas → candidatos |
| `/empresa/vagas`, `/empresa/vagas/nova` | empresa | Minhas vagas / criar |
| `/empresa/vagas/:jobId`, `…/editar` | empresa | Detalhe / editar |
| `/empresa/vagas/:jobId/candidatos` | empresa | Lista de candidatos |
| `/empresa/vagas/:jobId/candidatos/:userId` | empresa | Currículo do candidato |
| `/empresa/perfil`, `/empresa/perfil/editar` | empresa | Perfil da empresa |

## 3. Design System

Identidade preservada do projeto original: **tema escuro com roxo neon**.
Todos os valores vivem em [`src/styles/tokens.css`](../src/styles/tokens.css); componentes
só usam `var(--…)`, nunca cor/medida literal.

### Paleta

| Token | Valor | Uso |
|---|---|---|
| `--color-bg` | `#111111` | fundo da página |
| `--color-surface` | `#222222` | painéis/cards principais |
| `--color-surface-2` | `#333333` | navbar, inputs, elementos elevados |
| `--color-border` | `#444444` | bordas de campos |
| `--color-text` | `#f0f8ff` | texto principal |
| `--color-text-muted` | `#b8b8c4` | texto secundário |
| `--color-primary-300` | `#d8b4fe` | links hover, títulos de destaque |
| `--color-primary-400` | `#bc72fd` | subtítulos |
| `--color-primary-500` | `#9720ff` | **cor da marca**: botões, foco, glow |
| `--color-primary-700` | `#5500cc` | hover/pressed de botão |
| `--color-card` | `#9a6ccf` | cartão de vaga |
| `--color-danger` / `-hover` | `#f44336` / `#d32f2f` | excluir, sair |
| `--color-success` | `#2e9d4f` | confirmações |

Efeito **glow** (assinatura visual): `--glow-sm|md|lg` (box-shadow) e `--text-glow` (text-shadow).

### Escalas

- **Espaçamento** (base 4 px): `--space-1` 4 · `-2` 8 · `-3` 12 · `-4` 16 · `-5` 24 · `-6` 32 · `-7` 48
- **Raio**: `--radius-sm` 5 · `-md` 10 · `-lg` 15 · `-xl` 20 · `-full`
- **Tipografia**: Arial/Helvetica (como o original); `--font-size-sm` 14 · `-md` 16 · `-lg` 18 · `-xl` 24 · `-2xl` 28 · `-3xl` 35
- **Layout**: `--container-max` 1000 px · `--navbar-height` 72 px
- **Breakpoint**: 768 px (mobile abaixo)

### Componentes base (`components/ui`)

`Button` (primary · secondary · danger · ghost) · `TextField` / `TextAreaField` / `SelectField`
(label + erro integrados, acessíveis) · `Panel` (container com glow) · `PageTitle` ·
`StateMessage` (loading / vazio / erro) · `ToastProvider` + `useToast`.

### Acessibilidade

- Todo input tem `<label htmlFor>`; foco visível com `--color-primary-500`.
- Contraste texto/fundo ≥ 4.5:1 (branco sobre `#9720ff` ≈ 5.7:1).
- Navegação por `<nav>` + `NavLink` com `aria-current`.

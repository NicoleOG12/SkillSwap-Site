<h1 align="center">💻💜 SkillSwap 💜💻</h1>

<p align="center">
  <em>Agência de freelancers para <strong>programadores</strong> encontrarem oportunidades e <strong>empresas</strong> encontrarem talentos.</em>
</p>

---

## Sobre o projeto

O SkillSwap conecta freelancers/programadores e empresas: empresas criam e gerenciam vagas, usuários montam o currículo, se candidatam e recebem notificações quando são aceitos.

Projeto desenvolvido como **TCC** do curso de **Desenvolvimento de Sistemas** (2024). Acesse: <https://skillswap-site.vercel.app/>

## Stack

- **React 18** + **TypeScript** (strict)
- **Vite** (build/dev server)
- **React Router 7** (rotas protegidas por papel)
- **Firebase** (Authentication, Firestore, Storage)
- **CSS Modules** + design tokens (CSS custom properties)

## Como rodar

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # checagem de tipos
npm run build      # build de produção em dist/
```

Antes de rodar, copie `.env.example` para `.env.local` e preencha com as credenciais do seu projeto Firebase (as mesmas variáveis devem ser cadastradas no provedor de deploy).

## Estrutura

```
src/
├── app/          # App, rotas, paths
├── components/   # ui/ (design system) e layout/
├── features/     # auth, jobs, applications, curriculum, profile, notifications
├── hooks/  lib/  utils/  styles/  assets/
```

Arquitetura, convenções, rotas, modelo de dados e design system (paleta, espaçamento, tipografia) estão documentados em [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md).

## Funcionalidades

**Empresas:** criar, editar e excluir vagas · ver candidatos por vaga · aceitar, guardar ou excluir currículos · editar perfil.

**Usuários:** feed e pesquisa de vagas · criar/editar currículo · candidatar-se · notificações em tempo real · editar perfil.

## Desenvolvedoras

- [Nicole Oliveira Gonçalves](https://github.com/NicoleOG12)
- [Júlia Lins Pereira da Silva](https://github.com/linsjulia)

💜 Obrigada por apoiar esse projeto! — **Equipe SkillSwap**

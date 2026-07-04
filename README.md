# 💰 FinTrack — Finanças Pessoais

Aplicação full-stack de controle de finanças pessoais, com telas de CRUD e telas
analíticas/interativas (dashboard, orçamento, metas, simulador, calendário e
relatórios). Construída seguindo as convenções dos projetos de referência
`questionarios-2026` (back-end) e `nota-flow-app-main` (front-end).

---

## 🧱 Stack

**Back-end** — Spring Boot 3.5, Java 21, Spring Web, Spring Data JPA, Bean
Validation, banco **H2 em memória** (com seed no startup), Lombok e springdoc
(Swagger). Arquitetura em camadas no estilo _DevSuperior/Nélio Alves_
(`entities` → `repositories` → `dto` → `services` → `resources`), com tratamento
global de erros via `@ControllerAdvice`.

**Front-end** — React 18 + Vite + **TypeScript**, React Router v6,
**styled-components** (tema claro/escuro), **react-chartjs-2/Chart.js**,
**framer-motion**, **react-hot-toast**, **react-hook-form**, **lucide-react** e
Axios. Camada de serviços + custom hooks (`useApi`, `useDebounce`,
`useLocalStorage`, `useTransacoes`, `useCountUp`), Context API para tema e
usuário.

> ℹ️ **Decisões de biblioteca:** por consistência com o `nota-flow-app-main`,
> usei **styled-components** (em vez de Tailwind) e **react-chartjs-2** (em vez de
> Recharts). Onde o projeto de referência não tinha equivalente reutilizável,
> segui a spec: **framer-motion**, **react-hot-toast** e **react-hook-form**
> (o form-kit do nota-flow é um pacote privado). O dark mode e os custom hooks de
> fetch foram implementados sobre esse mesmo estilo.

---

## 📁 Estrutura

```
FinTrack/
├── backend/            # Spring Boot (API REST + H2 + seed)
│   └── src/main/java/br/ifmg/fintrack/
│       ├── constants/  # enums (TipoConta, TipoCategoria, TipoTransacao)
│       ├── entities/   # Usuario, Conta, Categoria, Transacao
│       ├── repositories/
│       ├── dto/        # DTOs de CRUD + DTOs analíticos
│       ├── services/   # regras de negócio + serviços analíticos
│       ├── resources/  # controllers REST (+ resources/exceptions)
│       └── config/     # CORS, OpenAPI, DataInitializer (seed)
└── frontend/           # React + Vite + TS
    └── src/
        ├── components/ # Button, Card, Modal, Input, Badge, ProgressBar,
        │               # ProgressRing, StatCard, Empty, Skeleton, Frame...
        ├── pages/      # dashboard, transacoes, contas, categorias,
        │               # orcamento, metas, simulador, calendario, relatorios
        ├── hooks/      # useApi, useDebounce, useLocalStorage, useTransacoes...
        ├── services/   # camada Axios por recurso
        ├── contexts/   # theme-context, user-context
        ├── lib/        # api.ts (instância Axios), chart-setup.ts
        ├── styles/     # themes (light/dark), global-styles
        └── utils/      # types, format, date, constants
```

---

## 🚀 Como rodar

### Pré-requisitos
- **Java 21+** e **Maven** (ou use o wrapper `./mvnw` incluído)
- **Node 18+** e **npm**

### 1) Back-end (porta 8080)

```bash
cd backend
./mvnw spring-boot:run
```

- API em `http://localhost:8080/api`
- Swagger UI em `http://localhost:8080/swagger-ui.html`
- Console H2 em `http://localhost:8080/h2-console`
  (JDBC URL: `jdbc:h2:mem:fintrack`, user `sa`, sem senha)

No primeiro start o `DataInitializer` popula o banco com **1 usuário, 3 contas,
8 categorias e ~60 transações** distribuídas nos últimos 6 meses.

### 2) Front-end (porta 5173)

```bash
cd frontend
npm install
npm run dev
```

Abra `http://localhost:5173`. A URL da API pode ser ajustada em `.env`
(veja `.env.example` → `VITE_API_URL`). O CORS do back já libera `localhost:5173`.

### 🧪 Rodar o front-end SEM o back-end (mock)

Para desenvolver a UI sem subir o Spring Boot, há um **mock em memória** que
responde a todas as rotas da API. Ele já vem **ligado** no `.env`:

```env
VITE_USE_MOCK=true
```

Com isso, basta `npm run dev` na pasta `frontend` — o app funciona sozinho
(dados de seed, CRUD, dashboard, orçamento, relatório etc.). As alterações
persistem enquanto a aba fica aberta e reiniciam ao recarregar.

**Para usar o back-end real de novo:** troque para `VITE_USE_MOCK=false` (ou
apague a linha) e reinicie o `npm run dev`.

**Para remover o mock de vez:** apague `src/lib/mock.ts` e as 2 linhas marcadas
com `MOCK` em `src/lib/api.ts`.

---

## 🔌 Endpoints principais

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET/POST/PUT/DELETE` | `/api/contas` | CRUD de contas (com saldo atual calculado) |
| `GET/POST/PUT/DELETE` | `/api/categorias` | CRUD de categorias (`?tipo=RECEITA\|DESPESA`) |
| `PATCH` | `/api/categorias/{id}/orcamento` | Atualiza só o orçamento (sliders) |
| `GET/POST/PUT/DELETE` | `/api/transacoes` | CRUD + filtros (`dataInicio`, `dataFim`, `contaId`, `categoriaId`, `tipo`) |
| `GET` | `/api/dashboard?mes=YYYY-MM` | Saldo, receitas/despesas, pizza e evolução mensal |
| `GET` | `/api/orcamento?mes=YYYY-MM` | Orçado × gasto por categoria |
| `GET` | `/api/relatorio?dataInicio=&dataFim=` | Totais, média diária, maior gasto e comparativo |

---

## 🖥️ Telas

**CRUD:** Contas (cards de saldo), Categorias (receita/despesa com cor+ícone),
Transações (tabela com busca _debounced_, filtros, ordenação por coluna e
paginação).

**Analíticas/interativas:** Dashboard (contadores animados + gráficos),
Orçamento (barras semafóricas + sliders que salvam no back), Metas de Economia
(anéis de progresso + projeção, persistidas em `localStorage`), Simulador
"E se?" (sliders reativos com `useReducer`/`useMemo`), Calendário Financeiro
(saldo por dia) e Relatórios (comparativo, ranking, gráfico e export **PDF/CSV**).

---

## ⚛️ Recursos de React explorados
Layout compartilhado com `Outlet` + rota 404 · Context API (tema dark/light e
usuário) · custom hooks reutilizáveis · `useReducer` (filtros de transações e
simulador) · `useMemo`/`useCallback` nas agregações · formulários controlados
validados (react-hook-form) · loading com _skeletons_, _empty states_ e
tratamento de erro · refetch + toasts após mutações · animações de entrada e
transições com framer-motion.

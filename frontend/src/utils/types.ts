// ===================== Tipos de dominio (espelham os DTOs do back) =====================

export type TipoConta = "CORRENTE" | "POUPANCA" | "CARTEIRA" | "INVESTIMENTO"
export type TipoCategoria = "RECEITA" | "DESPESA"
export type TipoTransacao = "RECEITA" | "DESPESA"

export interface Conta {
  id: number
  nome: string
  tipo: TipoConta
  saldoInicial: number
  cor: string
  saldoAtual: number
}

export interface Categoria {
  id: number
  nome: string
  tipo: TipoCategoria
  cor: string
  icone: string
  orcamentoMensal: number | null
}

export interface Transacao {
  id: number
  descricao: string
  valor: number
  data: string // ISO yyyy-MM-dd
  tipo: TipoTransacao
  contaId: number
  categoriaId: number
  contaNome?: string
  categoriaNome?: string
  categoriaCor?: string
  categoriaIcone?: string
}

// ----- Payloads de escrita (sem campos derivados) -----
export type ContaInput = Omit<Conta, "id" | "saldoAtual">
export type CategoriaInput = Omit<Categoria, "id">
export type TransacaoInput = Omit<
  Transacao,
  "id" | "contaNome" | "categoriaNome" | "categoriaCor" | "categoriaIcone"
>

// ===================== Tipos analiticos =====================

export interface CategoriaValor {
  id: number
  nome: string
  cor: string
  valor: number
  percentual: number
}

export interface EvolucaoMensal {
  mes: string
  label: string
  receitas: number
  despesas: number
}

export interface Dashboard {
  mes: string
  saldoTotal: number
  receitasMes: number
  despesasMes: number
  saldoMes: number
  despesasPorCategoria: CategoriaValor[]
  evolucaoMensal: EvolucaoMensal[]
  ultimasTransacoes: Transacao[]
}

export interface OrcamentoItem {
  categoriaId: number
  categoriaNome: string
  cor: string
  icone: string
  orcamentoMensal: number | null
  gasto: number
  percentual: number
}

export interface Orcamento {
  mes: string
  totalOrcado: number
  totalGasto: number
  percentualTotal: number
  itens: OrcamentoItem[]
}

export interface Comparativo {
  receitasAnterior: number
  despesasAnterior: number
  variacaoReceitas: number
  variacaoDespesas: number
}

export interface Relatorio {
  dataInicio: string
  dataFim: string
  totalReceitas: number
  totalDespesas: number
  saldo: number
  mediaDiaria: number
  porCategoria: CategoriaValor[]
  porConta: CategoriaValor[]
  maiorGasto: Transacao | null
  comparativo: Comparativo
}

// ===================== Metas de economia (localStorage) =====================

export interface Meta {
  id: string
  nome: string
  valorAlvo: number
  valorAtual: number
  dataAlvo: string // ISO yyyy-MM-dd
  cor: string
}

/**
 * ============================================================================
 * MOCK EM MEMORIA — permite rodar TODO o front-end sem o back-end.
 * ============================================================================
 * Como ligar/desligar:
 *   - Ligado quando `VITE_USE_MOCK=true` no arquivo .env (ver lib/api.ts).
 *   - Para DESFAZER de vez: apague este arquivo e as 2 linhas marcadas
 *     com "MOCK" em src/lib/api.ts, e remova VITE_USE_MOCK do .env.
 *
 * Ele instala um "adapter" no Axios que responde as mesmas rotas do back
 * (/api/contas, /api/categorias, /api/transacoes, /api/dashboard,
 *  /api/orcamento, /api/relatorio) com dados em memoria. As alteracoes
 * (criar/editar/excluir) persistem enquanto a aba estiver aberta e
 * reiniciam ao recarregar a pagina.
 * ============================================================================
 */
import { AxiosError, AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from "axios"
import {
  addMonths,
  differenceInCalendarDays,
  endOfMonth,
  format,
  parseISO,
  startOfMonth,
  subDays,
} from "date-fns"
import {
  Categoria,
  CategoriaValor,
  Conta,
  Dashboard,
  Orcamento,
  Relatorio,
  Transacao,
  TipoTransacao,
} from "@utils/types"

const MESES_ABREV = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"]

// --------------------------------------------------------------------------
// Estado em memoria
// --------------------------------------------------------------------------
interface ContaDB {
  id: number
  nome: string
  tipo: Conta["tipo"]
  saldoInicial: number
  cor: string
}
interface CategoriaDB {
  id: number
  nome: string
  tipo: Categoria["tipo"]
  cor: string
  icone: string
  orcamentoMensal: number | null
}
interface TransacaoDB {
  id: number
  descricao: string
  valor: number
  data: string
  tipo: TipoTransacao
  contaId: number
  categoriaId: number
}

let contas: ContaDB[] = []
let categorias: CategoriaDB[] = []
let transacoes: TransacaoDB[] = []
let seqConta = 0
let seqCategoria = 0
let seqTransacao = 0

const round2 = (n: number) => Math.round(n * 100) / 100

/** PRNG deterministico para gerar sempre o mesmo dataset (parecido com Random(42) do back). */
function mulberry32(seed: number) {
  return function () {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function seed() {
  const rng = mulberry32(42)
  const valor = (min: number, max: number) => round2(min + rng() * (max - min))
  const pick = <T>(arr: T[]) => arr[Math.floor(rng() * arr.length)]

  contas = [
    { id: 1, nome: "Nubank", tipo: "CORRENTE", saldoInicial: 2500, cor: "#8A05BE" },
    { id: 2, nome: "Poupanca CEF", tipo: "POUPANCA", saldoInicial: 8000, cor: "#0070C0" },
    { id: 3, nome: "Carteira", tipo: "CARTEIRA", saldoInicial: 300, cor: "#4CAF50" },
  ]
  seqConta = 3

  categorias = [
    { id: 1, nome: "Salario", tipo: "RECEITA", cor: "#4CAF50", icone: "wallet", orcamentoMensal: null },
    { id: 2, nome: "Freelance", tipo: "RECEITA", cor: "#00CC14", icone: "laptop", orcamentoMensal: null },
    { id: 3, nome: "Alimentacao", tipo: "DESPESA", cor: "#F23333", icone: "utensils", orcamentoMensal: 900 },
    { id: 4, nome: "Moradia", tipo: "DESPESA", cor: "#338BF2", icone: "home", orcamentoMensal: 1600 },
    { id: 5, nome: "Transporte", tipo: "DESPESA", cor: "#F98906", icone: "car", orcamentoMensal: 450 },
    { id: 6, nome: "Lazer", tipo: "DESPESA", cor: "#9C27B0", icone: "gamepad-2", orcamentoMensal: 350 },
    { id: 7, nome: "Saude", tipo: "DESPESA", cor: "#E91E63", icone: "heart-pulse", orcamentoMensal: 300 },
    { id: 8, nome: "Educacao", tipo: "DESPESA", cor: "#3F51B5", icone: "book-open", orcamentoMensal: null },
  ]
  seqCategoria = 8

  const despesasCat = categorias.filter((c) => c.tipo === "DESPESA")
  const descricoes: Record<string, string[]> = {
    Moradia: ["Aluguel", "Conta de luz", "Conta de agua", "Internet"],
    Alimentacao: ["Supermercado", "Restaurante", "Delivery", "Padaria", "Cafe"],
    Transporte: ["Combustivel", "Uber", "Onibus", "Estacionamento"],
    Lazer: ["Cinema", "Streaming", "Show", "Jogos", "Bar com amigos"],
    Saude: ["Farmacia", "Consulta medica", "Academia", "Exames"],
    Educacao: ["Curso online", "Livros", "Mensalidade", "Workshop"],
  }
  const valorDespesa = (nome: string) => {
    switch (nome) {
      case "Moradia": return valor(1200, 1600)
      case "Alimentacao": return valor(40, 320)
      case "Transporte": return valor(20, 180)
      case "Lazer": return valor(30, 250)
      case "Saude": return valor(50, 400)
      case "Educacao": return valor(90, 500)
      default: return valor(30, 200)
    }
  }

  transacoes = []
  seqTransacao = 0
  const hoje = new Date()
  const addTx = (t: Omit<TransacaoDB, "id">) => transacoes.push({ ...t, id: ++seqTransacao })
  const diaDoMes = (base: Date, dia: number) => {
    const d = new Date(base.getFullYear(), base.getMonth(), Math.min(dia, endOfMonth(base).getDate()))
    return format(d > hoje ? hoje : d, "yyyy-MM-dd")
  }

  for (let i = 5; i >= 0; i--) {
    const mesBase = startOfMonth(addMonths(hoje, -i))
    addTx({ descricao: "Salario mensal", valor: valor(4800, 5200), data: diaDoMes(mesBase, 5), tipo: "RECEITA", contaId: 1, categoriaId: 1 })
    if (rng() > 0.5) {
      addTx({ descricao: "Projeto freelance", valor: valor(600, 1800), data: diaDoMes(mesBase, 8 + Math.floor(rng() * 15)), tipo: "RECEITA", contaId: 1, categoriaId: 2 })
    }
    const qtd = 8 + Math.floor(rng() * 3)
    for (let d = 0; d < qtd; d++) {
      const cat = pick(despesasCat)
      const conta = pick(contas)
      addTx({
        descricao: pick(descricoes[cat.nome] ?? ["Compra diversa"]),
        valor: valorDespesa(cat.nome),
        data: diaDoMes(mesBase, 1 + Math.floor(rng() * 27)),
        tipo: "DESPESA",
        contaId: conta.id,
        categoriaId: cat.id,
      })
    }
  }
}

seed()

// --------------------------------------------------------------------------
// Mapeamento para os DTOs esperados pelo front
// --------------------------------------------------------------------------
function saldoAtual(contaId: number, saldoInicial: number): number {
  const delta = transacoes
    .filter((t) => t.contaId === contaId)
    .reduce((acc, t) => acc + (t.tipo === "RECEITA" ? t.valor : -t.valor), 0)
  return round2(saldoInicial + delta)
}

function toContaDTO(c: ContaDB): Conta {
  return { ...c, saldoAtual: saldoAtual(c.id, c.saldoInicial) }
}

function toTransacaoDTO(t: TransacaoDB): Transacao {
  const conta = contas.find((c) => c.id === t.contaId)
  const cat = categorias.find((c) => c.id === t.categoriaId)
  return {
    ...t,
    contaNome: conta?.nome,
    categoriaNome: cat?.nome,
    categoriaCor: cat?.cor,
    categoriaIcone: cat?.icone,
  }
}

const percentual = (parte: number, total: number) => (total > 0 ? round2((parte / total) * 100) : 0)
const parseMes = (mes?: string) => (mes ? parseISO(`${mes}-01`) : startOfMonth(new Date()))
const inRange = (data: string, ini: string, fim: string) => data >= ini && data <= fim
const somaTipo = (lista: TransacaoDB[], tipo: TipoTransacao) =>
  round2(lista.filter((t) => t.tipo === tipo).reduce((a, t) => a + t.valor, 0))

function agrupar(lista: TransacaoDB[], por: "categoria" | "conta"): CategoriaValor[] {
  const mapa = new Map<number, number>()
  lista
    .filter((t) => t.tipo === "DESPESA")
    .forEach((t) => {
      const key = por === "categoria" ? t.categoriaId : t.contaId
      mapa.set(key, (mapa.get(key) ?? 0) + t.valor)
    })
  const total = [...mapa.values()].reduce((a, v) => a + v, 0)
  const itens: CategoriaValor[] = []
  mapa.forEach((valor, id) => {
    const ref = por === "categoria" ? categorias.find((c) => c.id === id) : contas.find((c) => c.id === id)
    itens.push({ id, nome: ref?.nome ?? "-", cor: ref?.cor ?? "#94a3b8", valor: round2(valor), percentual: percentual(valor, total) })
  })
  return itens.sort((a, b) => b.valor - a.valor)
}

function buildDashboard(mes?: string): Dashboard {
  const ref = parseMes(mes)
  const ini = format(startOfMonth(ref), "yyyy-MM-dd")
  const fim = format(endOfMonth(ref), "yyyy-MM-dd")
  const doMes = transacoes.filter((t) => inRange(t.data, ini, fim))

  const evolucao = []
  for (let i = 5; i >= 0; i--) {
    const ym = addMonths(ref, -i)
    const mIni = format(startOfMonth(ym), "yyyy-MM-dd")
    const mFim = format(endOfMonth(ym), "yyyy-MM-dd")
    const list = transacoes.filter((t) => inRange(t.data, mIni, mFim))
    evolucao.push({
      mes: format(ym, "yyyy-MM"),
      label: `${MESES_ABREV[ym.getMonth()]}/${String(ym.getFullYear()).slice(2)}`,
      receitas: somaTipo(list, "RECEITA"),
      despesas: somaTipo(list, "DESPESA"),
    })
  }

  const receitasMes = somaTipo(doMes, "RECEITA")
  const despesasMes = somaTipo(doMes, "DESPESA")
  return {
    mes: format(ref, "yyyy-MM"),
    saldoTotal: round2(contas.reduce((a, c) => a + saldoAtual(c.id, c.saldoInicial), 0)),
    receitasMes,
    despesasMes,
    saldoMes: round2(receitasMes - despesasMes),
    despesasPorCategoria: agrupar(doMes, "categoria"),
    evolucaoMensal: evolucao,
    ultimasTransacoes: [...transacoes]
      .sort((a, b) => (b.data === a.data ? b.id - a.id : b.data.localeCompare(a.data)))
      .slice(0, 5)
      .map(toTransacaoDTO),
  }
}

function buildOrcamento(mes?: string): Orcamento {
  const ref = parseMes(mes)
  const ini = format(startOfMonth(ref), "yyyy-MM-dd")
  const fim = format(endOfMonth(ref), "yyyy-MM-dd")
  const doMes = transacoes.filter((t) => inRange(t.data, ini, fim))
  const despesasCat = categorias.filter((c) => c.tipo === "DESPESA")

  let totalOrcado = 0
  let totalGasto = 0
  const itens = despesasCat.map((cat) => {
    const gasto = round2(doMes.filter((t) => t.tipo === "DESPESA" && t.categoriaId === cat.id).reduce((a, t) => a + t.valor, 0))
    if (cat.orcamentoMensal) totalOrcado += cat.orcamentoMensal
    totalGasto += gasto
    return {
      categoriaId: cat.id,
      categoriaNome: cat.nome,
      cor: cat.cor,
      icone: cat.icone,
      orcamentoMensal: cat.orcamentoMensal,
      gasto,
      percentual: cat.orcamentoMensal ? percentual(gasto, cat.orcamentoMensal) : 0,
    }
  })
  itens.sort((a, b) => {
    const aTem = a.orcamentoMensal != null
    const bTem = b.orcamentoMensal != null
    if (aTem !== bTem) return aTem ? -1 : 1
    return b.gasto - a.gasto
  })
  return { mes: format(ref, "yyyy-MM"), totalOrcado: round2(totalOrcado), totalGasto: round2(totalGasto), percentualTotal: percentual(totalGasto, totalOrcado), itens }
}

function buildRelatorio(dataInicio?: string, dataFim?: string): Relatorio {
  const hoje = new Date()
  const ini = dataInicio || format(startOfMonth(hoje), "yyyy-MM-dd")
  const fim = dataFim || format(hoje, "yyyy-MM-dd")
  const lista = transacoes.filter((t) => inRange(t.data, ini, fim))

  const totalReceitas = somaTipo(lista, "RECEITA")
  const totalDespesas = somaTipo(lista, "DESPESA")
  const dias = Math.max(1, differenceInCalendarDays(parseISO(fim), parseISO(ini)) + 1)

  const maior = lista.filter((t) => t.tipo === "DESPESA").sort((a, b) => b.valor - a.valor)[0]

  // Periodo anterior de mesmo tamanho.
  const fimAnt = subDays(parseISO(ini), 1)
  const iniAnt = subDays(fimAnt, dias - 1)
  const anterior = transacoes.filter((t) => inRange(t.data, format(iniAnt, "yyyy-MM-dd"), format(fimAnt, "yyyy-MM-dd")))
  const recAnt = somaTipo(anterior, "RECEITA")
  const despAnt = somaTipo(anterior, "DESPESA")
  const variacao = (atual: number, ant: number) => (ant > 0 ? round2(((atual - ant) / ant) * 100) : 0)

  return {
    dataInicio: ini,
    dataFim: fim,
    totalReceitas,
    totalDespesas,
    saldo: round2(totalReceitas - totalDespesas),
    mediaDiaria: round2(totalDespesas / dias),
    porCategoria: agrupar(lista, "categoria"),
    porConta: agrupar(lista, "conta"),
    maiorGasto: maior ? toTransacaoDTO(maior) : null,
    comparativo: {
      receitasAnterior: recAnt,
      despesasAnterior: despAnt,
      variacaoReceitas: variacao(totalReceitas, recAnt),
      variacaoDespesas: variacao(totalDespesas, despAnt),
    },
  }
}

// --------------------------------------------------------------------------
// Roteamento das requisicoes
// --------------------------------------------------------------------------
interface Routed {
  status: number
  data: unknown
}

function notFound(msg: string): never {
  throw { __mock404: true, message: msg }
}

function route(method: string, url: string, params: Record<string, string>, body: any): Routed {
  const idOf = (re: RegExp) => Number(url.match(re)![1])

  // -------- Contas --------
  if (url === "/api/contas") {
    if (method === "GET") return { status: 200, data: contas.map(toContaDTO) }
    if (method === "POST") {
      const c: ContaDB = { id: ++seqConta, nome: body.nome, tipo: body.tipo, saldoInicial: Number(body.saldoInicial), cor: body.cor }
      contas.push(c)
      return { status: 201, data: toContaDTO(c) }
    }
  }
  if (/^\/api\/contas\/\d+$/.test(url)) {
    const id = idOf(/\/api\/contas\/(\d+)/)
    const c = contas.find((x) => x.id === id)
    if (!c) notFound("Conta nao encontrada")
    if (method === "GET") return { status: 200, data: toContaDTO(c!) }
    if (method === "PUT") {
      Object.assign(c!, { nome: body.nome, tipo: body.tipo, saldoInicial: Number(body.saldoInicial), cor: body.cor })
      return { status: 200, data: toContaDTO(c!) }
    }
    if (method === "DELETE") {
      transacoes = transacoes.filter((t) => t.contaId !== id)
      contas = contas.filter((x) => x.id !== id)
      return { status: 204, data: null }
    }
  }

  // -------- Categorias --------
  if (url === "/api/categorias") {
    if (method === "GET") {
      const lista = params.tipo ? categorias.filter((c) => c.tipo === params.tipo) : categorias
      return { status: 200, data: lista.map((c) => ({ ...c })) }
    }
    if (method === "POST") {
      const c: CategoriaDB = {
        id: ++seqCategoria,
        nome: body.nome,
        tipo: body.tipo,
        cor: body.cor,
        icone: body.icone,
        orcamentoMensal: body.orcamentoMensal != null ? Number(body.orcamentoMensal) : null,
      }
      categorias.push(c)
      return { status: 201, data: { ...c } }
    }
  }
  if (/^\/api\/categorias\/\d+\/orcamento$/.test(url) && method === "PATCH") {
    const id = idOf(/\/api\/categorias\/(\d+)\/orcamento/)
    const c = categorias.find((x) => x.id === id)
    if (!c) notFound("Categoria nao encontrada")
    c!.orcamentoMensal = body.orcamentoMensal != null ? Number(body.orcamentoMensal) : null
    return { status: 200, data: { ...c } }
  }
  if (/^\/api\/categorias\/\d+$/.test(url)) {
    const id = idOf(/\/api\/categorias\/(\d+)/)
    const c = categorias.find((x) => x.id === id)
    if (!c) notFound("Categoria nao encontrada")
    if (method === "PUT") {
      Object.assign(c!, {
        nome: body.nome,
        tipo: body.tipo,
        cor: body.cor,
        icone: body.icone,
        orcamentoMensal: body.orcamentoMensal != null ? Number(body.orcamentoMensal) : null,
      })
      return { status: 200, data: { ...c } }
    }
    if (method === "DELETE") {
      transacoes = transacoes.filter((t) => t.categoriaId !== id)
      categorias = categorias.filter((x) => x.id !== id)
      return { status: 204, data: null }
    }
  }

  // -------- Transacoes --------
  if (url === "/api/transacoes") {
    if (method === "GET") {
      let lista = [...transacoes]
      if (params.dataInicio) lista = lista.filter((t) => t.data >= params.dataInicio)
      if (params.dataFim) lista = lista.filter((t) => t.data <= params.dataFim)
      if (params.contaId) lista = lista.filter((t) => t.contaId === Number(params.contaId))
      if (params.categoriaId) lista = lista.filter((t) => t.categoriaId === Number(params.categoriaId))
      if (params.tipo) lista = lista.filter((t) => t.tipo === params.tipo)
      lista.sort((a, b) => (b.data === a.data ? b.id - a.id : b.data.localeCompare(a.data)))
      return { status: 200, data: lista.map(toTransacaoDTO) }
    }
    if (method === "POST") {
      const t: TransacaoDB = {
        id: ++seqTransacao,
        descricao: body.descricao,
        valor: Number(body.valor),
        data: body.data,
        tipo: body.tipo,
        contaId: Number(body.contaId),
        categoriaId: Number(body.categoriaId),
      }
      transacoes.push(t)
      return { status: 201, data: toTransacaoDTO(t) }
    }
  }
  if (/^\/api\/transacoes\/\d+$/.test(url)) {
    const id = idOf(/\/api\/transacoes\/(\d+)/)
    const t = transacoes.find((x) => x.id === id)
    if (!t) notFound("Transacao nao encontrada")
    if (method === "PUT") {
      Object.assign(t!, {
        descricao: body.descricao,
        valor: Number(body.valor),
        data: body.data,
        tipo: body.tipo,
        contaId: Number(body.contaId),
        categoriaId: Number(body.categoriaId),
      })
      return { status: 200, data: toTransacaoDTO(t!) }
    }
    if (method === "DELETE") {
      transacoes = transacoes.filter((x) => x.id !== id)
      return { status: 204, data: null }
    }
  }

  // -------- Analiticos --------
  if (url === "/api/dashboard" && method === "GET") return { status: 200, data: buildDashboard(params.mes) }
  if (url === "/api/orcamento" && method === "GET") return { status: 200, data: buildOrcamento(params.mes) }
  if (url === "/api/relatorio" && method === "GET") return { status: 200, data: buildRelatorio(params.dataInicio, params.dataFim) }

  notFound(`Rota nao mapeada no mock: ${method} ${url}`)
}

// --------------------------------------------------------------------------
// Instalacao do adapter no Axios
// --------------------------------------------------------------------------
const delay = (ms: number) => new Promise((r) => setTimeout(r, ms))

export function installMock(instance: AxiosInstance) {
  instance.defaults.adapter = async (config: InternalAxiosRequestConfig): Promise<AxiosResponse> => {
    await delay(220) // simula latencia para os skeletons aparecerem
    const method = (config.method || "get").toUpperCase()
    const url = (config.url || "").split("?")[0]
    const params = (config.params ?? {}) as Record<string, string>
    const body = typeof config.data === "string" ? JSON.parse(config.data) : config.data

    try {
      const { status, data } = route(method, url, params, body)
      return {
        data,
        status,
        statusText: status === 204 ? "No Content" : "OK",
        headers: {},
        config,
        request: {},
      } as AxiosResponse
    } catch (e: any) {
      if (e?.__mock404) {
        const response = {
          data: { message: e.message, error: "Recurso nao encontrado", status: 404 },
          status: 404,
          statusText: "Not Found",
          headers: {},
          config,
          request: {},
        } as AxiosResponse
        throw new AxiosError(e.message, "ERR_BAD_REQUEST", config, {}, response)
      }
      throw e
    }
  }

  // eslint-disable-next-line no-console
  console.info("%c[FinTrack] Mock ativo — rodando sem back-end.", "color:#338BF2;font-weight:bold")
}

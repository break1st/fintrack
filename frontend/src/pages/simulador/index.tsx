import React, { useMemo, useReducer } from "react"
import { Line } from "react-chartjs-2"
import { TrendingUp, Wallet, PiggyBank, Sparkles } from "lucide-react"

import PageHeader from "@components/page-header"
import Skeleton from "@components/skeleton"
import EmptyState from "@components/empty"
import CategoryIcon from "@components/icon"
import { useApi } from "@hooks/useApi"
import { useTheme } from "@contexts/hooks"
import { dashboardService } from "@services/dashboard"
import { Dashboard } from "@utils/types"
import { formatCurrency } from "@utils/format"

import { Layout, Panel, Control, Slider, Result, ResultBox, ChartArea, Horizon } from "./styles"

// ===================== useReducer: estado do simulador =====================
interface SimState {
  rendaAjuste: number // -50 .. +50 (%)
  cortes: Record<number, number> // categoriaId -> % de corte (0..100)
  meses: number
}

type SimAction =
  | { type: "SET_RENDA"; value: number }
  | { type: "SET_CORTE"; id: number; value: number }
  | { type: "SET_MESES"; value: number }
  | { type: "RESET" }

const initialState: SimState = { rendaAjuste: 0, cortes: {}, meses: 6 }

function reducer(state: SimState, action: SimAction): SimState {
  switch (action.type) {
    case "SET_RENDA":
      return { ...state, rendaAjuste: action.value }
    case "SET_CORTE":
      return { ...state, cortes: { ...state.cortes, [action.id]: action.value } }
    case "SET_MESES":
      return { ...state, meses: action.value }
    case "RESET":
      return { ...initialState, meses: state.meses }
    default:
      return state
  }
}

const Simulador: React.FC = () => {
  const { data, loading } = useApi<Dashboard>(() => dashboardService.obter())
  const { mode } = useTheme()
  const [state, dispatch] = useReducer(reducer, initialState)

  const gridColor = mode === "dark" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"
  const tickColor = mode === "dark" ? "#9FB0C7" : "#5B6675"

  // Todos os calculos derivam do estado + baseline — memoizados (foco do useMemo).
  const sim = useMemo(() => {
    const receitaBase = data?.receitasMes ?? 0
    const categorias = data?.despesasPorCategoria ?? []
    const despesaBase = categorias.reduce((acc, c) => acc + c.valor, 0)

    const receitaSim = receitaBase * (1 + state.rendaAjuste / 100)
    const despesaSim = categorias.reduce(
      (acc, c) => acc + c.valor * (1 - (state.cortes[c.id] ?? 0) / 100),
      0,
    )

    const sobraBase = receitaBase - despesaBase
    const sobraSim = receitaSim - despesaSim
    const saldoInicial = data?.saldoTotal ?? 0

    // Projecao do saldo mes a mes.
    const labels = ["Hoje"]
    const serieAtual = [saldoInicial]
    const serieSim = [saldoInicial]
    for (let m = 1; m <= state.meses; m++) {
      labels.push(`Mes ${m}`)
      serieAtual.push(saldoInicial + sobraBase * m)
      serieSim.push(saldoInicial + sobraSim * m)
    }

    return {
      categorias,
      sobraBase,
      sobraSim,
      diffMensal: sobraSim - sobraBase,
      acumulado: (sobraSim - sobraBase) * state.meses,
      saldoFinalSim: saldoInicial + sobraSim * state.meses,
      labels,
      serieAtual,
      serieSim,
    }
  }, [data, state])

  if (loading || !data) {
    return (
      <>
        <PageHeader title="Simulador E se?" subtitle="Explore cenarios financeiros" />
        <Skeleton $height="420px" $radius="16px" />
      </>
    )
  }

  if (data.despesasPorCategoria.length === 0) {
    return (
      <>
        <PageHeader title="Simulador E se?" subtitle="Explore cenarios financeiros" />
        <EmptyState title="Sem dados suficientes" description="Registre despesas no mes atual para simular cenarios." />
      </>
    )
  }

  const lineData = {
    labels: sim.labels,
    datasets: [
      {
        label: "Cenario atual",
        data: sim.serieAtual,
        borderColor: "#94a3b8",
        borderDash: [6, 6],
        backgroundColor: "transparent",
        tension: 0.3,
        pointRadius: 2,
      },
      {
        label: "Cenario simulado",
        data: sim.serieSim,
        borderColor: "#338BF2",
        backgroundColor: "rgba(51,139,242,0.12)",
        fill: true,
        tension: 0.3,
        pointRadius: 3,
      },
    ],
  }

  return (
    <>
      <PageHeader
        title='Simulador "E se?"'
        subtitle="Mexa nos sliders e veja o impacto no seu saldo em tempo real"
      />

      <Layout>
        <Panel>
          <h3>Ajustes</h3>

          <Control>
            <div className="top">
              <span className="name">
                <TrendingUp size={16} /> Ajustar renda
              </span>
              <span className="val">
                {state.rendaAjuste > 0 ? "+" : ""}
                {state.rendaAjuste}%
              </span>
            </div>
            <Slider
              type="range"
              min={-50}
              max={50}
              step={5}
              value={state.rendaAjuste}
              $accent="#16A34A"
              onChange={(e) => dispatch({ type: "SET_RENDA", value: Number(e.target.value) })}
            />
          </Control>

          <div style={{ fontSize: 12, color: "#9AA4B2", margin: "18px 0 10px" }}>
            Cortar gastos por categoria
          </div>

          {sim.categorias.map((c) => (
            <Control key={c.id}>
              <div className="top">
                <span className="name">
                  <span className="dot" style={{ background: c.cor }}>
                    <CategoryIcon name="tag" size={14} />
                  </span>
                  {c.nome}
                </span>
                <span className="val">-{state.cortes[c.id] ?? 0}%</span>
              </div>
              <Slider
                type="range"
                min={0}
                max={100}
                step={5}
                value={state.cortes[c.id] ?? 0}
                $accent={c.cor}
                onChange={(e) => dispatch({ type: "SET_CORTE", id: c.id, value: Number(e.target.value) })}
              />
            </Control>
          ))}
        </Panel>

        <Panel>
          <h3>Projecao de saldo</h3>

          <Horizon>
            {[3, 6, 12].map((m) => (
              <button
                key={m}
                className={state.meses === m ? "active" : ""}
                onClick={() => dispatch({ type: "SET_MESES", value: m })}
              >
                {m} meses
              </button>
            ))}
          </Horizon>

          <Result>
            <ResultBox $accent="#16A34A">
              <span>Sobra mensal simulada</span>
              <strong>{formatCurrency(sim.sobraSim)}</strong>
            </ResultBox>
            <ResultBox $accent={sim.diffMensal >= 0 ? "#338BF2" : "#EF4444"}>
              <span>Diferenca / mes</span>
              <strong>
                {sim.diffMensal >= 0 ? "+" : ""}
                {formatCurrency(sim.diffMensal)}
              </strong>
            </ResultBox>
            <ResultBox $accent="#6366F1">
              <span>Economia em {state.meses} meses</span>
              <strong>
                {sim.acumulado >= 0 ? "+" : ""}
                {formatCurrency(sim.acumulado)}
              </strong>
            </ResultBox>
          </Result>

          <ChartArea>
            <Line
              data={lineData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                interaction: { mode: "index", intersect: false },
                plugins: {
                  legend: { position: "top", labels: { color: tickColor, usePointStyle: true } },
                  tooltip: {
                    callbacks: { label: (ctx) => ` ${ctx.dataset.label}: ${formatCurrency(Number(ctx.raw))}` },
                  },
                },
                scales: {
                  x: { grid: { color: gridColor }, ticks: { color: tickColor } },
                  y: { grid: { color: gridColor }, ticks: { color: tickColor } },
                },
              }}
            />
          </ChartArea>

          <div style={{ marginTop: 16, display: "flex", gap: 20, flexWrap: "wrap", fontSize: 14, color: tickColor }}>
            <span>
              <Wallet size={15} style={{ verticalAlign: "-2px" }} /> Saldo hoje:{" "}
              <b style={{ color: mode === "dark" ? "#fff" : "#1F2733" }}>{formatCurrency(data.saldoTotal)}</b>
            </span>
            <span>
              <PiggyBank size={15} style={{ verticalAlign: "-2px" }} /> Saldo projetado:{" "}
              <b style={{ color: mode === "dark" ? "#fff" : "#1F2733" }}>{formatCurrency(sim.saldoFinalSim)}</b>
            </span>
            <span>
              <Sparkles size={15} style={{ verticalAlign: "-2px" }} /> Sobra atual:{" "}
              <b style={{ color: mode === "dark" ? "#fff" : "#1F2733" }}>{formatCurrency(sim.sobraBase)}</b>
            </span>
          </div>
        </Panel>
      </Layout>
    </>
  )
}

export default Simulador

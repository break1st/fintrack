import React, { useMemo, useState } from "react"
import { Doughnut, Line } from "react-chartjs-2"
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from "lucide-react"

import PageHeader from "@components/page-header"
import MonthPicker from "@components/month-picker"
import StatCard from "@components/stat-card"
import Skeleton from "@components/skeleton"
import EmptyState from "@components/empty"
import Badge from "@components/badge"
import CategoryIcon from "@components/icon"
import { useApi } from "@hooks/useApi"
import { useTheme } from "@contexts/hooks"
import { dashboardService } from "@services/dashboard"
import { Dashboard as DashboardData } from "@utils/types"
import { formatCurrency, formatDateShort } from "@utils/format"
import { currentMonth } from "@utils/date"

import { StatGrid, ChartsGrid, ChartCard, RecentCard, RecentItem } from "./styles"

const Dashboard: React.FC = () => {
  const [mes, setMes] = useState(currentMonth())
  const { mode } = useTheme()

  const { data, loading } = useApi<DashboardData>(() => dashboardService.obter(mes), [mes])

  const gridColor = mode === "dark" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"
  const tickColor = mode === "dark" ? "#9FB0C7" : "#5B6675"

  // Dados do grafico de pizza (despesas por categoria).
  const doughnutData = useMemo(() => {
    const itens = data?.despesasPorCategoria ?? []
    return {
      labels: itens.map((i) => i.nome),
      datasets: [
        {
          data: itens.map((i) => i.valor),
          backgroundColor: itens.map((i) => i.cor),
          borderWidth: 0,
          hoverOffset: 6,
        },
      ],
    }
  }, [data])

  // Dados do grafico de linha (evolucao mensal).
  const lineData = useMemo(() => {
    const serie = data?.evolucaoMensal ?? []
    return {
      labels: serie.map((e) => e.label),
      datasets: [
        {
          label: "Receitas",
          data: serie.map((e) => e.receitas),
          borderColor: "#16A34A",
          backgroundColor: "rgba(22,163,74,0.12)",
          fill: true,
          tension: 0.35,
          pointRadius: 3,
        },
        {
          label: "Despesas",
          data: serie.map((e) => e.despesas),
          borderColor: "#EF4444",
          backgroundColor: "rgba(239,68,68,0.10)",
          fill: true,
          tension: 0.35,
          pointRadius: 3,
        },
      ],
    }
  }, [data])

  if (loading || !data) {
    return (
      <>
        <PageHeader title="Dashboard" subtitle="Visao geral das suas financas" />
        <StatGrid>
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} $height="118px" $radius="16px" />
          ))}
        </StatGrid>
        <Skeleton $height="320px" $radius="16px" />
      </>
    )
  }

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="Visao geral das suas financas"
        action={<MonthPicker value={mes} onChange={setMes} />}
      />

      <StatGrid>
        <StatCard label="Saldo total" value={data.saldoTotal} icon={<Wallet size={22} />} color="#338BF2" delay={0} />
        <StatCard label="Receitas do mes" value={data.receitasMes} icon={<TrendingUp size={22} />} color="#16A34A" delay={0.06} />
        <StatCard label="Despesas do mes" value={data.despesasMes} icon={<TrendingDown size={22} />} color="#EF4444" delay={0.12} />
        <StatCard label="Resultado do mes" value={data.saldoMes} icon={<PiggyBank size={22} />} color="#6366F1" delay={0.18} />
      </StatGrid>

      <ChartsGrid>
        <ChartCard>
          <h3>Despesas por categoria</h3>
          <div className="chart-area">
            {data.despesasPorCategoria.length === 0 ? (
              <EmptyState title="Sem despesas neste mes" />
            ) : (
              <Doughnut
                data={doughnutData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  cutout: "62%",
                  plugins: {
                    legend: { position: "bottom", labels: { color: tickColor, padding: 14, usePointStyle: true } },
                    tooltip: {
                      callbacks: {
                        label: (ctx) => ` ${ctx.label}: ${formatCurrency(Number(ctx.raw))}`,
                      },
                    },
                  },
                }}
              />
            )}
          </div>
        </ChartCard>

        <ChartCard>
          <h3>Receitas x Despesas (6 meses)</h3>
          <div className="chart-area">
            <Line
              data={lineData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                interaction: { mode: "index", intersect: false },
                plugins: {
                  legend: { position: "top", labels: { color: tickColor, usePointStyle: true } },
                  tooltip: {
                    callbacks: {
                      label: (ctx) => ` ${ctx.dataset.label}: ${formatCurrency(Number(ctx.raw))}`,
                    },
                  },
                },
                scales: {
                  x: { grid: { color: gridColor }, ticks: { color: tickColor } },
                  y: { grid: { color: gridColor }, ticks: { color: tickColor } },
                },
              }}
            />
          </div>
        </ChartCard>
      </ChartsGrid>

      <RecentCard>
        <h3>Ultimas transacoes</h3>
        {data.ultimasTransacoes.length === 0 ? (
          <EmptyState title="Nenhuma transacao registrada" />
        ) : (
          data.ultimasTransacoes.map((t) => (
            <RecentItem key={t.id}>
              <div className="dot" style={{ background: t.categoriaCor ?? "#94a3b8" }}>
                <CategoryIcon name={t.categoriaIcone} size={18} />
              </div>
              <div className="meta">
                <strong>{t.descricao}</strong>
                <span>
                  {t.categoriaNome} · {t.contaNome} · {formatDateShort(t.data)}
                </span>
              </div>
              <Badge color={t.tipo === "RECEITA" ? "#16A34A" : "#EF4444"}>
                {t.tipo === "RECEITA" ? "+" : "-"} {formatCurrency(t.valor)}
              </Badge>
            </RecentItem>
          ))
        )}
      </RecentCard>
    </>
  )
}

export default Dashboard

import React, { useEffect, useMemo, useState } from "react"
import toast from "react-hot-toast"
import { PiggyBank, Wallet, TrendingDown } from "lucide-react"

import PageHeader from "@components/page-header"
import MonthPicker from "@components/month-picker"
import StatCard from "@components/stat-card"
import Skeleton from "@components/skeleton"
import EmptyState from "@components/empty"
import CategoryIcon from "@components/icon"
import ProgressBar, { corPorPercentual } from "@components/progress-bar"
import { useApi } from "@hooks/useApi"
import { orcamentoService } from "@services/orcamento"
import { categoriasService } from "@services/categorias"
import { getErrorMessage } from "@lib/api"
import { Orcamento as OrcamentoData } from "@utils/types"
import { formatCurrency, formatPercent } from "@utils/format"
import { currentMonth } from "@utils/date"

import { Summary, List, BudgetCard, CardHead, SliderRow, Slider } from "./styles"

const Orcamento: React.FC = () => {
  const [mes, setMes] = useState(currentMonth())
  const { data, loading } = useApi<OrcamentoData>(() => orcamentoService.obter(mes), [mes])

  // Estado local dos orcamentos (para os sliders reagirem instantaneamente).
  const [valores, setValores] = useState<Record<number, number>>({})

  useEffect(() => {
    if (data) {
      const inicial: Record<number, number> = {}
      data.itens.forEach((i) => {
        inicial[i.categoriaId] = i.orcamentoMensal ?? 0
      })
      setValores(inicial)
    }
  }, [data])

  // Totais recalculados a partir do estado local (useMemo — cabe a definicao da spec).
  const totais = useMemo(() => {
    const itens = data?.itens ?? []
    const orcado = itens.reduce((acc, i) => acc + (valores[i.categoriaId] ?? 0), 0)
    const gasto = itens.reduce((acc, i) => acc + i.gasto, 0)
    return { orcado, gasto, pct: orcado > 0 ? (gasto / orcado) * 100 : 0 }
  }, [data, valores])

  const salvar = async (categoriaId: number, valor: number) => {
    try {
      await categoriasService.atualizarOrcamento(categoriaId, valor)
      toast.success("Orcamento atualizado", { id: `orc-${categoriaId}` })
    } catch (err) {
      toast.error(getErrorMessage(err))
    }
  }

  if (loading || !data) {
    return (
      <>
        <PageHeader title="Orcamento" subtitle="Planeje e acompanhe seus gastos" />
        <Skeleton $height="120px" $radius="16px" />
      </>
    )
  }

  return (
    <>
      <PageHeader
        title="Orcamento"
        subtitle="Ajuste os limites com os sliders — salva automaticamente"
        action={<MonthPicker value={mes} onChange={setMes} />}
      />

      <Summary>
        <StatCard label="Total orcado" value={totais.orcado} icon={<Wallet size={22} />} color="#338BF2" />
        <StatCard label="Total gasto" value={totais.gasto} icon={<TrendingDown size={22} />} color="#EF4444" />
        <StatCard
          label="Disponivel"
          value={totais.orcado - totais.gasto}
          icon={<PiggyBank size={22} />}
          color="#16A34A"
          hint={
            <div style={{ marginTop: 4 }}>
              <ProgressBar value={totais.pct} />
            </div>
          }
        />
      </Summary>

      {data.itens.length === 0 ? (
        <EmptyState title="Sem categorias de despesa" description="Crie categorias de despesa para planejar o orcamento." />
      ) : (
        <List>
          {data.itens.map((item) => {
            const orcamento = valores[item.categoriaId] ?? 0
            const pct = orcamento > 0 ? (item.gasto / orcamento) * 100 : 0
            return (
              <BudgetCard key={item.categoriaId}>
                <CardHead>
                  <div className="icon" style={{ background: item.cor }}>
                    <CategoryIcon name={item.icone} size={20} />
                  </div>
                  <div className="title">
                    <strong>{item.categoriaNome}</strong>
                    <span>
                      {formatCurrency(item.gasto)} de {formatCurrency(orcamento)}
                    </span>
                  </div>
                  <div className="pct" style={{ color: corPorPercentual(pct) }}>
                    {orcamento > 0 ? formatPercent(pct) : "—"}
                  </div>
                </CardHead>

                <ProgressBar value={pct} />

                <SliderRow>
                  <label>Orcamento</label>
                  <Slider
                    type="range"
                    min={0}
                    max={5000}
                    step={50}
                    value={orcamento}
                    onChange={(e) =>
                      setValores((prev) => ({
                        ...prev,
                        [item.categoriaId]: Number(e.target.value),
                      }))
                    }
                    onMouseUp={(e) => salvar(item.categoriaId, Number((e.target as HTMLInputElement).value))}
                    onTouchEnd={(e) => salvar(item.categoriaId, Number((e.target as HTMLInputElement).value))}
                  />
                  <output>{formatCurrency(orcamento)}</output>
                </SliderRow>
              </BudgetCard>
            )
          })}
        </List>
      )}
    </>
  )
}

export default Orcamento

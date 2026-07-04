import React, { useMemo, useState } from "react"
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  format,
  isSameDay,
  parseISO,
} from "date-fns"

import PageHeader from "@components/page-header"
import MonthPicker from "@components/month-picker"
import Skeleton from "@components/skeleton"
import Modal from "@components/modal"
import EmptyState from "@components/empty"
import Badge from "@components/badge"
import CategoryIcon from "@components/icon"
import { useApi } from "@hooks/useApi"
import { transacoesService } from "@services/transacoes"
import { Transacao } from "@utils/types"
import { formatCurrency, formatCompact, formatDate } from "@utils/format"
import { currentMonth, monthRange } from "@utils/date"

import { CalendarCard, Weekdays, DaysGrid, DayCell, Legend, DayList } from "./styles"

const WEEKDAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sab"]

const Calendario: React.FC = () => {
  const [mes, setMes] = useState(currentMonth())
  const { inicio, fim } = useMemo(() => monthRange(mes), [mes])

  const { data, loading } = useApi<Transacao[]>(
    () => transacoesService.listar({ dataInicio: inicio, dataFim: fim }),
    [inicio, fim],
  )
  const transacoes = data ?? []

  const [selectedDay, setSelectedDay] = useState<string | null>(null)

  // Saldo liquido por dia (ISO -> valor) — memoizado.
  const netByDay = useMemo(() => {
    const map: Record<string, number> = {}
    transacoes.forEach((t) => {
      const delta = t.tipo === "RECEITA" ? t.valor : -t.valor
      map[t.data] = (map[t.data] ?? 0) + delta
    })
    return map
  }, [transacoes])

  const dias = useMemo(() => {
    const first = startOfMonth(parseISO(`${mes}-01`))
    return eachDayOfInterval({ start: first, end: endOfMonth(first) })
  }, [mes])

  const offset = getDay(dias[0]) // domingos = 0

  const transacoesDoDia = selectedDay ? transacoes.filter((t) => t.data === selectedDay) : []
  const netDoDia = selectedDay ? (netByDay[selectedDay] ?? 0) : 0

  return (
    <>
      <PageHeader
        title="Calendario Financeiro"
        subtitle="Cada dia mostra o saldo liquido — clique para ver as transacoes"
        action={<MonthPicker value={mes} onChange={setMes} />}
      />

      {loading ? (
        <Skeleton $height="480px" $radius="16px" />
      ) : (
        <CalendarCard>
          <Weekdays>
            {WEEKDAYS.map((w) => (
              <span key={w}>{w}</span>
            ))}
          </Weekdays>
          <DaysGrid>
            {Array.from({ length: offset }).map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {dias.map((dia, i) => {
              const iso = format(dia, "yyyy-MM-dd")
              const net = netByDay[iso]
              const tone = net === undefined ? "none" : net >= 0 ? "pos" : "neg"
              return (
                <DayCell
                  key={iso}
                  $tone={tone}
                  $today={isSameDay(dia, new Date())}
                  onClick={() => net !== undefined && setSelectedDay(iso)}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.2, delay: i * 0.006 }}
                >
                  <span className="num">{format(dia, "d")}</span>
                  <span className="net">
                    {net !== undefined && (net >= 0 ? "+" : "") + formatCompact(net)}
                  </span>
                </DayCell>
              )
            })}
          </DaysGrid>

          <Legend>
            <span>
              <i style={{ background: "#16A34A" }} /> Dia positivo (sobrou)
            </span>
            <span>
              <i style={{ background: "#EF4444" }} /> Dia negativo (gastou mais)
            </span>
          </Legend>
        </CalendarCard>
      )}

      <Modal
        open={!!selectedDay}
        title={selectedDay ? formatDate(selectedDay) : ""}
        onClose={() => setSelectedDay(null)}
      >
        <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ color: "#9AA4B2", fontSize: 14 }}>Saldo do dia</span>
          <Badge color={netDoDia >= 0 ? "#16A34A" : "#EF4444"}>
            {netDoDia >= 0 ? "+" : ""}
            {formatCurrency(netDoDia)}
          </Badge>
        </div>
        {transacoesDoDia.length === 0 ? (
          <EmptyState title="Nenhuma transacao neste dia" />
        ) : (
          <DayList>
            {transacoesDoDia.map((t) => (
              <div className="item" key={t.id}>
                <div className="dot" style={{ background: t.categoriaCor ?? "#94a3b8" }}>
                  <CategoryIcon name={t.categoriaIcone} size={16} />
                </div>
                <div className="meta">
                  <strong>{t.descricao}</strong>
                  <span>
                    {t.categoriaNome} · {t.contaNome}
                  </span>
                </div>
                <Badge color={t.tipo === "RECEITA" ? "#16A34A" : "#EF4444"}>
                  {t.tipo === "RECEITA" ? "+" : "-"} {formatCurrency(t.valor)}
                </Badge>
              </div>
            ))}
          </DayList>
        )}
      </Modal>
    </>
  )
}

export default Calendario

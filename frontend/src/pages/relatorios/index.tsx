import React, { useRef, useState } from "react"
import { Bar } from "react-chartjs-2"
import toast from "react-hot-toast"
import { ArrowUpRight, ArrowDownRight, FileText, Download, Trophy } from "lucide-react"

import PageHeader from "@components/page-header"
import Button from "@components/button"
import Skeleton from "@components/skeleton"
import EmptyState from "@components/empty"
import { Input } from "@components/form"
import ProgressBar from "@components/progress-bar"
import { useApi } from "@hooks/useApi"
import { useTheme } from "@contexts/hooks"
import { relatorioService } from "@services/relatorio"
import { Relatorio } from "@utils/types"
import { formatCurrency, formatPercent, formatDateShort } from "@utils/format"
import { monthRange, currentMonth } from "@utils/date"

import {
  FilterBar,
  Report,
  CompareGrid,
  CompareCard,
  TwoCol,
  Panel,
  RankItem,
  Highlight,
} from "./styles"

const Relatorios: React.FC = () => {
  const range = monthRange(currentMonth())
  const [dataInicio, setDataInicio] = useState(range.inicio)
  const [dataFim, setDataFim] = useState(range.fim)
  const { mode } = useTheme()

  const { data, loading } = useApi<Relatorio>(
    () => relatorioService.obter(dataInicio, dataFim),
    [dataInicio, dataFim],
  )

  const reportRef = useRef<HTMLDivElement>(null)
  const [exporting, setExporting] = useState(false)

  const gridColor = mode === "dark" ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)"
  const tickColor = mode === "dark" ? "#9FB0C7" : "#5B6675"

  // ----- Exportar como PDF (html2canvas + jsPDF, importados sob demanda) -----
  const exportPDF = async () => {
    if (!reportRef.current) return
    setExporting(true)
    try {
      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ])
      const canvas = await html2canvas(reportRef.current, {
        backgroundColor: mode === "dark" ? "#0B1120" : "#F5F7FB",
        scale: 2,
      })
      const img = canvas.toDataURL("image/png")
      const pdf = new jsPDF("p", "mm", "a4")
      const width = pdf.internal.pageSize.getWidth()
      const height = (canvas.height * width) / canvas.width
      pdf.addImage(img, "PNG", 0, 0, width, height)
      pdf.save(`relatorio-fintrack-${dataInicio}_a_${dataFim}.pdf`)
      toast.success("PDF exportado!")
    } catch {
      toast.error("Falha ao exportar PDF")
    } finally {
      setExporting(false)
    }
  }

  // ----- Exportar ranking como CSV (nativo, sem lib) -----
  const exportCSV = () => {
    if (!data) return
    const linhas = [
      ["Categoria", "Valor", "Percentual"],
      ...data.porCategoria.map((c) => [c.nome, c.valor.toFixed(2), c.percentual.toFixed(2)]),
      [],
      ["Total receitas", data.totalReceitas.toFixed(2), ""],
      ["Total despesas", data.totalDespesas.toFixed(2), ""],
      ["Saldo", data.saldo.toFixed(2), ""],
    ]
    const csv = linhas.map((l) => l.join(";")).join("\n")
    const blob = new Blob([`﻿${csv}`], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `relatorio-fintrack-${dataInicio}_a_${dataFim}.csv`
    a.click()
    URL.revokeObjectURL(url)
    toast.success("CSV exportado!")
  }

  const barData = {
    labels: data?.porCategoria.map((c) => c.nome) ?? [],
    datasets: [
      {
        label: "Despesas",
        data: data?.porCategoria.map((c) => c.valor) ?? [],
        backgroundColor: data?.porCategoria.map((c) => c.cor) ?? [],
        borderRadius: 6,
      },
    ],
  }

  const renderVariation = (valor: number, invert = false) => {
    // Para despesas, aumento e "ruim" (vermelho); para receitas, aumento e "bom".
    const positivo = invert ? valor <= 0 : valor >= 0
    const color = positivo ? "#16A34A" : "#EF4444"
    const Icon = valor >= 0 ? ArrowUpRight : ArrowDownRight
    return (
      <span className="variation" style={{ color }}>
        <Icon size={14} /> {formatPercent(Math.abs(valor))} vs periodo anterior
      </span>
    )
  }

  return (
    <>
      <PageHeader title="Relatorios" subtitle="Analise um periodo e compare com o anterior" />

      <FilterBar>
        <div className="field">
          <label>De</label>
          <Input type="date" value={dataInicio} onChange={(e) => setDataInicio(e.target.value)} />
        </div>
        <div className="field">
          <label>Ate</label>
          <Input type="date" value={dataFim} onChange={(e) => setDataFim(e.target.value)} />
        </div>
        <div className="spacer" />
        <Button variant="secondary" icon={<FileText size={18} />} onClick={exportPDF} loading={exporting}>
          Exportar PDF
        </Button>
        <Button variant="secondary" icon={<Download size={18} />} onClick={exportCSV}>
          Exportar CSV
        </Button>
      </FilterBar>

      {loading || !data ? (
        <Skeleton $height="480px" $radius="16px" />
      ) : (
        <Report ref={reportRef}>
          <CompareGrid>
            <CompareCard>
              <div className="label">Receitas no periodo</div>
              <div className="value" style={{ color: "#16A34A" }}>
                {formatCurrency(data.totalReceitas)}
              </div>
              {renderVariation(data.comparativo.variacaoReceitas)}
            </CompareCard>
            <CompareCard>
              <div className="label">Despesas no periodo</div>
              <div className="value" style={{ color: "#EF4444" }}>
                {formatCurrency(data.totalDespesas)}
              </div>
              {renderVariation(data.comparativo.variacaoDespesas, true)}
            </CompareCard>
            <CompareCard>
              <div className="label">Saldo do periodo</div>
              <div className="value" style={{ color: data.saldo >= 0 ? "#338BF2" : "#EF4444" }}>
                {formatCurrency(data.saldo)}
              </div>
              <span style={{ fontSize: 12, color: "#9AA4B2" }}>
                {formatDateShort(data.dataInicio)} — {formatDateShort(data.dataFim)}
              </span>
            </CompareCard>
          </CompareGrid>

          <Highlight>
            <div className="box">
              <span>Media diaria de gastos</span>
              <strong>{formatCurrency(data.mediaDiaria)}</strong>
            </div>
            <div className="box">
              <span>Maior gasto do periodo</span>
              <strong>
                {data.maiorGasto ? `${data.maiorGasto.descricao} — ${formatCurrency(data.maiorGasto.valor)}` : "—"}
              </strong>
            </div>
            <div className="box">
              <span>Categorias com gasto</span>
              <strong>{data.porCategoria.length}</strong>
            </div>
          </Highlight>

          {data.porCategoria.length === 0 ? (
            <Panel>
              <EmptyState title="Sem despesas no periodo" description="Ajuste as datas para ver os dados." />
            </Panel>
          ) : (
            <TwoCol>
              <Panel>
                <h3>Despesas por categoria</h3>
                <div className="chart-area">
                  <Bar
                    data={barData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { display: false },
                        tooltip: { callbacks: { label: (ctx) => ` ${formatCurrency(Number(ctx.raw))}` } },
                      },
                      scales: {
                        x: { grid: { display: false }, ticks: { color: tickColor } },
                        y: { grid: { color: gridColor }, ticks: { color: tickColor } },
                      },
                    }}
                  />
                </div>
              </Panel>

              <Panel>
                <h3>
                  <Trophy size={18} style={{ verticalAlign: "-3px", marginRight: 6 }} />
                  Ranking de categorias
                </h3>
                {data.porCategoria.map((c) => (
                  <RankItem key={c.id}>
                    <div className="top">
                      <span className="name">
                        <i style={{ background: c.cor }} />
                        {c.nome}
                      </span>
                      <span className="val">{formatCurrency(c.valor)}</span>
                    </div>
                    <ProgressBar value={c.percentual} color={c.cor} height={6} />
                  </RankItem>
                ))}
              </Panel>
            </TwoCol>
          )}
        </Report>
      )}
    </>
  )
}

export default Relatorios

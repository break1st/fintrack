import { format, parseISO } from "date-fns"
import { ptBR } from "date-fns/locale"

/** Formata um numero como moeda brasileira (R$ 1.234,56). */
export function formatCurrency(value: number | null | undefined): string {
  const v = value ?? 0
  return v.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
}

/** Formata numero compacto (R$ 1,2 mil) para cartoes com pouco espaco. */
export function formatCompact(value: number | null | undefined): string {
  const v = value ?? 0
  return v.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    notation: "compact",
    maximumFractionDigits: 1,
  })
}

/** Formata percentual com uma casa decimal (77,9%). */
export function formatPercent(value: number | null | undefined): string {
  const v = value ?? 0
  return `${v.toLocaleString("pt-BR", { maximumFractionDigits: 1 })}%`
}

/** Data ISO (yyyy-MM-dd) -> "03 jul 2026". */
export function formatDate(iso: string): string {
  return format(parseISO(iso), "dd MMM yyyy", { locale: ptBR })
}

/** Data ISO -> "03/07/2026". */
export function formatDateShort(iso: string): string {
  return format(parseISO(iso), "dd/MM/yyyy", { locale: ptBR })
}

/** "2026-07" -> "Julho 2026". */
export function formatMonthLabel(mes: string): string {
  return format(parseISO(`${mes}-01`), "MMMM yyyy", { locale: ptBR }).replace(/^\w/, (c) =>
    c.toUpperCase(),
  )
}

/** Converte hex (#RRGGBB) para rgba com alpha — util para fundos suaves. */
export function rgba(hex: string, alpha: number): string {
  let c = hex.startsWith("#") ? hex.slice(1) : hex
  if (c.length === 3) {
    c = c
      .split("")
      .map((ch) => ch + ch)
      .join("")
  }
  const r = parseInt(c.slice(0, 2), 16)
  const g = parseInt(c.slice(2, 4), 16)
  const b = parseInt(c.slice(4, 6), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

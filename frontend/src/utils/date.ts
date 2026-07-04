import { addMonths, format, parseISO } from "date-fns"

/** Mes atual no formato "YYYY-MM". */
export function currentMonth(): string {
  return format(new Date(), "yyyy-MM")
}

/** Data de hoje no formato ISO "yyyy-MM-dd". */
export function today(): string {
  return format(new Date(), "yyyy-MM-dd")
}

/** Soma (ou subtrai) meses a um valor "YYYY-MM". */
export function shiftMonth(mes: string, amount: number): string {
  return format(addMonths(parseISO(`${mes}-01`), amount), "yyyy-MM")
}

/** Primeiro e ultimo dia (ISO) de um mes "YYYY-MM". */
export function monthRange(mes: string): { inicio: string; fim: string } {
  const first = parseISO(`${mes}-01`)
  const last = new Date(first.getFullYear(), first.getMonth() + 1, 0)
  return {
    inicio: format(first, "yyyy-MM-dd"),
    fim: format(last, "yyyy-MM-dd"),
  }
}

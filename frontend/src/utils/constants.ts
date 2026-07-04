import { TipoConta } from "@utils/types"

/** Rotulos amigaveis para os tipos de conta. */
export const TIPO_CONTA_LABEL: Record<TipoConta, string> = {
  CORRENTE: "Conta corrente",
  POUPANCA: "Poupanca",
  CARTEIRA: "Carteira",
  INVESTIMENTO: "Investimento",
}

/** Paleta padrao para o seletor de cores (categorias/contas). */
export const CORES_PALETA = [
  "#338BF2",
  "#6366F1",
  "#8A05BE",
  "#EF4444",
  "#F59E0B",
  "#16A34A",
  "#0EA5E9",
  "#EC4899",
  "#14B8A6",
  "#F97316",
  "#64748B",
  "#0070C0",
]

/**
 * Icones sugeridos (lucide-react) para categorias. As chaves batem com os nomes
 * usados na seed do back-end.
 */
export const ICONES_CATEGORIA = [
  "wallet",
  "laptop",
  "utensils",
  "home",
  "car",
  "gamepad-2",
  "heart-pulse",
  "book-open",
  "shopping-cart",
  "plane",
  "gift",
  "coffee",
  "smartphone",
  "dumbbell",
  "graduation-cap",
  "piggy-bank",
]

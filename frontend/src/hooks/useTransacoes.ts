import { useMemo } from "react"
import { useApi } from "@hooks/useApi"
import { transacoesService, TransacaoFiltros } from "@services/transacoes"
import { Transacao } from "@utils/types"

/**
 * Encapsula a busca de transacoes com filtros, reexecutando sempre que qualquer
 * filtro muda. Retorna a lista, estados de carregamento/erro e um refetch.
 */
export function useTransacoes(filtros?: TransacaoFiltros) {
  // Serializa os filtros para servir de dependencia estavel do useApi.
  const chave = useMemo(() => JSON.stringify(filtros ?? {}), [filtros])

  const { data, loading, error, refetch } = useApi<Transacao[]>(
    () => transacoesService.listar(filtros),
    [chave],
  )

  return {
    transacoes: data ?? [],
    loading,
    error,
    refetch,
  }
}

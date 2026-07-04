import { api } from "@lib/api"
import { Transacao, TransacaoInput, TipoTransacao } from "@utils/types"

export interface TransacaoFiltros {
  dataInicio?: string
  dataFim?: string
  contaId?: number
  categoriaId?: number
  tipo?: TipoTransacao
}

/** Remove chaves vazias/undefined para nao enviar query params em branco. */
function limparFiltros(filtros?: TransacaoFiltros): Record<string, unknown> {
  if (!filtros) return {}
  return Object.fromEntries(
    Object.entries(filtros).filter(([, v]) => v !== undefined && v !== "" && v !== null),
  )
}

export const transacoesService = {
  listar: async (filtros?: TransacaoFiltros): Promise<Transacao[]> => {
    const { data } = await api.get<Transacao[]>("/api/transacoes", {
      params: limparFiltros(filtros),
    })
    return data
  },

  criar: async (payload: TransacaoInput): Promise<Transacao> => {
    const { data } = await api.post<Transacao>("/api/transacoes", payload)
    return data
  },

  atualizar: async (id: number, payload: TransacaoInput): Promise<Transacao> => {
    const { data } = await api.put<Transacao>(`/api/transacoes/${id}`, payload)
    return data
  },

  remover: async (id: number): Promise<void> => {
    await api.delete(`/api/transacoes/${id}`)
  },
}

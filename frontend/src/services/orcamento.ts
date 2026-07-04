import { api } from "@lib/api"
import { Orcamento } from "@utils/types"

export const orcamentoService = {
  obter: async (mes?: string): Promise<Orcamento> => {
    const { data } = await api.get<Orcamento>("/api/orcamento", {
      params: mes ? { mes } : undefined,
    })
    return data
  },
}

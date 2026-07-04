import { api } from "@lib/api"
import { Relatorio } from "@utils/types"

export const relatorioService = {
  obter: async (dataInicio?: string, dataFim?: string): Promise<Relatorio> => {
    const { data } = await api.get<Relatorio>("/api/relatorio", {
      params: { dataInicio, dataFim },
    })
    return data
  },
}

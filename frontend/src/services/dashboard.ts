import { api } from "@lib/api"
import { Dashboard } from "@utils/types"

export const dashboardService = {
  obter: async (mes?: string): Promise<Dashboard> => {
    const { data } = await api.get<Dashboard>("/api/dashboard", {
      params: mes ? { mes } : undefined,
    })
    return data
  },
}

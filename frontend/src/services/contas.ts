import { api } from "@lib/api"
import { Conta, ContaInput } from "@utils/types"

export const contasService = {
  listar: async (): Promise<Conta[]> => {
    const { data } = await api.get<Conta[]>("/api/contas")
    return data
  },

  buscarPorId: async (id: number): Promise<Conta> => {
    const { data } = await api.get<Conta>(`/api/contas/${id}`)
    return data
  },

  criar: async (payload: ContaInput): Promise<Conta> => {
    const { data } = await api.post<Conta>("/api/contas", payload)
    return data
  },

  atualizar: async (id: number, payload: ContaInput): Promise<Conta> => {
    const { data } = await api.put<Conta>(`/api/contas/${id}`, payload)
    return data
  },

  remover: async (id: number): Promise<void> => {
    await api.delete(`/api/contas/${id}`)
  },
}

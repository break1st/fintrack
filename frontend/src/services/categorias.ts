import { api } from "@lib/api"
import { Categoria, CategoriaInput, TipoCategoria } from "@utils/types"

export const categoriasService = {
  listar: async (tipo?: TipoCategoria): Promise<Categoria[]> => {
    const { data } = await api.get<Categoria[]>("/api/categorias", {
      params: tipo ? { tipo } : undefined,
    })
    return data
  },

  criar: async (payload: CategoriaInput): Promise<Categoria> => {
    const { data } = await api.post<Categoria>("/api/categorias", payload)
    return data
  },

  atualizar: async (id: number, payload: CategoriaInput): Promise<Categoria> => {
    const { data } = await api.put<Categoria>(`/api/categorias/${id}`, payload)
    return data
  },

  /** Atualiza somente o orcamento mensal (sliders da tela de Orcamento). */
  atualizarOrcamento: async (id: number, orcamentoMensal: number): Promise<Categoria> => {
    const { data } = await api.patch<Categoria>(`/api/categorias/${id}/orcamento`, {
      orcamentoMensal,
    })
    return data
  },

  remover: async (id: number): Promise<void> => {
    await api.delete(`/api/categorias/${id}`)
  },
}

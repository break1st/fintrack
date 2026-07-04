import axios, { AxiosError } from "axios"

/**
 * Instancia unica do Axios (mesmo padrao do lib/api.ts do nota-flow-app-main).
 * A URL base vem da variavel VITE_API_URL; por padrao aponta para o back local.
 */
export const baseURL = import.meta.env.VITE_API_URL || "http://localhost:8080"

export const api = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
})

// MOCK: roda o front sem back-end quando VITE_USE_MOCK=true. Remova estas 2 linhas para desfazer.
import { installMock } from "@lib/mock"
if (import.meta.env.VITE_USE_MOCK === "true") installMock(api)

/** Formato do erro padronizado retornado pelo @RestControllerAdvice do back. */
interface StandardError {
  message?: string
  error?: string
  errors?: { field: string; message: string }[]
}

/**
 * Extrai uma mensagem amigavel de um erro do Axios, priorizando o corpo
 * StandardError/ValidationError do back-end.
 */
export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<StandardError>
    const data = axiosError.response?.data
    if (data?.errors && data.errors.length > 0) {
      return data.errors.map((e) => e.message).join(", ")
    }
    if (data?.message) return data.message
    if (axiosError.code === "ERR_NETWORK") {
      return "Nao foi possivel conectar ao servidor. O back-end esta rodando?"
    }
  }
  return "Ocorreu um erro inesperado. Tente novamente."
}

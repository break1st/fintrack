import { useEffect, useState } from "react"

/**
 * Retorna uma versao "atrasada" do valor, atualizada apenas apos `delay` ms
 * sem mudancas. Usado na busca por descricao das transacoes.
 */
export function useDebounce<T>(value: T, delay = 400): T {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}

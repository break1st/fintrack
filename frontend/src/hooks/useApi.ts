import { DependencyList, useCallback, useEffect, useState } from "react"
import { getErrorMessage } from "@lib/api"

interface UseApiResult<T> {
  data: T | null
  loading: boolean
  error: string | null
  refetch: () => Promise<void>
  setData: React.Dispatch<React.SetStateAction<T | null>>
}

/**
 * Hook generico de leitura: executa o `fetcher`, controla loading/erro e
 * reexecuta quando as dependencias mudam. Segue o espirito dos hooks de
 * data-fetching do nota-flow-app-main, porem baseado em Axios + custom hook.
 */
export function useApi<T>(fetcher: () => Promise<T>, deps: DependencyList = []): UseApiResult<T> {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // O fetcher e memoizado pelas deps para evitar re-execucoes desnecessarias.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const run = useCallback(fetcher, deps)

  const refetch = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await run()
      setData(result)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [run])

  useEffect(() => {
    refetch()
  }, [refetch])

  return { data, loading, error, refetch, setData }
}

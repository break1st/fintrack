import { useCallback, useEffect, useState } from "react"

/**
 * useState persistido no localStorage. Usado nas Metas de Economia (que nao tem
 * entidade no back) e na preferencia de tema.
 */
export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {
  const [stored, setStored] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? (JSON.parse(item) as T) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      setStored((prev) => (value instanceof Function ? value(prev) : value))
    },
    [],
  )

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(stored))
    } catch {
      // Ignora falhas de escrita (ex.: modo privado).
    }
  }, [key, stored])

  return [stored, setValue]
}

import React, { createContext, useContext } from "react"

interface Usuario {
  id: number
  nome: string
  email: string
}

interface UserContextValue {
  usuario: Usuario
}

// Sistema sem autenticacao real: usuario fixo (seed id=1), exposto via Context.
const USUARIO_PADRAO: Usuario = {
  id: 1,
  nome: "Breno Alves",
  email: "breno@fintrack.dev",
}

const UserContext = createContext<UserContextValue>({ usuario: USUARIO_PADRAO })

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <UserContext.Provider value={{ usuario: USUARIO_PADRAO }}>{children}</UserContext.Provider>
}

export function useUser(): UserContextValue {
  return useContext(UserContext)
}

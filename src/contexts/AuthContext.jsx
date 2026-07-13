import { createContext, useMemo, useState } from 'react'

import { CURRENT_USER } from '@/mocks/user.mock'

// Contexto preparado para futura integração com API REST + JWT.
// Por enquanto opera com um usuário mockado; nenhuma autenticação real ocorre aqui.
export const AuthContext = createContext(null)

function AuthProvider({ children }) {
  const [user, setUser] = useState(CURRENT_USER)
  const [token, setToken] = useState(null) // placeholder para o JWT retornado pela API
  const [isLoading, setIsLoading] = useState(false)

  // TODO: substituir por chamada real (ex: POST /auth/login), salvar o token
  // retornado (state + storage seguro) e atualizar `user` com a resposta da API.
  async function login() {
    setIsLoading(true)
    setUser(CURRENT_USER)
    setIsLoading(false)
  }

  // TODO: invalidar o token na API e limpar qualquer armazenamento persistido.
  function logout() {
    setUser(null)
    setToken(null)
  }

  const value = useMemo(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user),
      isLoading,
      login,
      logout,
    }),
    [user, token, isLoading],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export default AuthProvider

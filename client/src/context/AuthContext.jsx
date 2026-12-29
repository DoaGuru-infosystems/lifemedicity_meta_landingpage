import { createContext, useContext, useMemo } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '../lib/queryKeys'
import { authService } from '../services/authService'

const AuthContext = createContext(null)

/**
 * Provides authenticated admin state via TanStack Query (['me'])
 * and login/logout mutations backed by httpOnly cookie auth.
 */
export function AuthProvider({ children }) {
  const queryClient = useQueryClient()

  const meQuery = useQuery({
    queryKey: queryKeys.me,
    queryFn: async ({ signal }) => {
      try {
        const data = await authService.me(signal)
        return data?.admin ?? null
      } catch (error) {
        if (error?.status === 401) {
          return null
        }
        throw error
      }
    },
    retry: false,
    staleTime: 5 * 60 * 1000,
  })

  const loginMutation = useMutation({
    mutationFn: authService.login,
    onSuccess: (data) => {
      queryClient.setQueryData(queryKeys.me, data?.admin ?? null)
    },
  })

  const logoutMutation = useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      queryClient.clear()
    },
    onError: () => {
      queryClient.clear()
    },
  })

  const user = meQuery.data ?? null

  const value = useMemo(
    () => ({
      user,
      isLoading: meQuery.isLoading,
      isAuthenticated: Boolean(user),
      login: loginMutation.mutateAsync,
      logout: logoutMutation.mutateAsync,
      isLoggingIn: loginMutation.isPending,
      isLoggingOut: logoutMutation.isPending,
    }),
    [
      user,
      meQuery.isLoading,
      loginMutation.mutateAsync,
      logoutMutation.mutateAsync,
      loginMutation.isPending,
      logoutMutation.isPending,
    ]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

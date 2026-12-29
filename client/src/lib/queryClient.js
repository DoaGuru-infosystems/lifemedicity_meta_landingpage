import { QueryCache, QueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { queryKeys } from './queryKeys'

let isHandling401 = false

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error, query) => {
      if (error?.status === 401 && query?.queryKey?.[0] !== queryKeys.me[0]) {
        queryClient.setQueryData(queryKeys.me, null)

        if (!isHandling401) {
          isHandling401 = true
          toast.error('Session expired, please log in again')

          if (
            typeof window !== 'undefined' &&
            window.location.pathname.startsWith('/admin') &&
            window.location.pathname !== '/admin/login'
          ) {
            window.history.replaceState(null, '', '/admin/login?expired=1')
            window.dispatchEvent(new PopStateEvent('popstate'))
          }

          setTimeout(() => {
            isHandling401 = false
          }, 1500)
        }
      }
    },
  }),
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
      gcTime: 10 * 60 * 1000,
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
      retry: (failureCount, error) => {
        if (error?.status >= 400 && error?.status < 500) return false
        return failureCount < 2
      },
      retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 8000),
    },
    mutations: {
      retry: false,
    },
  },
})

import { useQuery } from '@tanstack/react-query'
import { queryKeys } from '../lib/queryKeys'
import { leadService } from '../services/leadService'

/**
 * TanStack Query hook for dedicated /api/dashboard statistics.
 */
export function useDashboardStats() {
  const query = useQuery({
    queryKey: queryKeys.stats,
    queryFn: ({ signal }) => leadService.getDashboardStats(signal),
    staleTime: 2 * 60 * 1000,
  })

  return {
    stats: query.data ?? null,
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
  }
}

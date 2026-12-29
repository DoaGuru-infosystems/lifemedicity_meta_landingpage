import { useEffect } from 'react'
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { queryKeys } from '../lib/queryKeys'
import { leadService } from '../services/leadService'

/**
 * TanStack Query hook for paginated/filtered Popup Leads with
 * next-page prefetch, optimistic status updates, and delete mutation.
 */
export function usePopupLeads(params = { page: 1, limit: 10 }) {
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: queryKeys.popupLeads.list(params),
    queryFn: ({ signal }) => leadService.getPopupLeads(params, signal),
    placeholderData: keepPreviousData,
  })

  const leads = query.data?.leads ?? []
  const pagination = query.data?.pagination ?? {
    total: 0,
    page: params.page || 1,
    limit: params.limit || 10,
    totalPages: 1,
  }

  // Prefetch next page for instant Next clicks
  useEffect(() => {
    if (query.isPlaceholderData) return
    if (pagination.page < pagination.totalPages) {
      const nextParams = { ...params, page: pagination.page + 1 }
      queryClient.prefetchQuery({
        queryKey: queryKeys.popupLeads.list(nextParams),
        queryFn: ({ signal }) => leadService.getPopupLeads(nextParams, signal),
      })
    }
  }, [pagination.page, pagination.totalPages, query.isPlaceholderData, params, queryClient])

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }) => leadService.updatePopupLeadStatus(id, status),
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.popupLeads.all })
      const previousLists = queryClient.getQueriesData({
        queryKey: queryKeys.popupLeads.all,
      })

      queryClient.setQueriesData({ queryKey: queryKeys.popupLeads.all }, (old) => {
        if (!old || !Array.isArray(old.leads)) return old
        return {
          ...old,
          leads: old.leads.map((item) =>
            item.id === id ? { ...item, status } : item
          ),
        }
      })

      return { previousLists }
    },
    onError: (error, _variables, context) => {
      if (context?.previousLists) {
        context.previousLists.forEach(([key, data]) => {
          queryClient.setQueryData(key, data)
        })
      }
      toast.error(error?.message || 'Failed to update lead status')
    },
    onSuccess: () => {
      toast.success('Lead status updated')
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.popupLeads.all })
      queryClient.invalidateQueries({ queryKey: queryKeys.stats })
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id) => leadService.deletePopupLead(id),
    onSuccess: () => {
      toast.success('Lead deleted')
      queryClient.invalidateQueries({ queryKey: queryKeys.popupLeads.all })
      queryClient.invalidateQueries({ queryKey: queryKeys.stats })
    },
    onError: (error) => {
      toast.error(error?.message || 'Failed to delete lead')
    },
  })

  return {
    leads,
    pagination,
    isPending: query.isPending,
    isLoading: query.isLoading,
    isFetching: query.isFetching,
    isPlaceholderData: query.isPlaceholderData,
    error: query.error,
    refetch: query.refetch,
    updateStatus: updateStatusMutation.mutateAsync,
    updatingId: updateStatusMutation.isPending ? updateStatusMutation.variables?.id : null,
    deleteLead: deleteMutation.mutateAsync,
    isDeleting: deleteMutation.isPending,
    deletingId: deleteMutation.isPending ? deleteMutation.variables : null,
  }
}

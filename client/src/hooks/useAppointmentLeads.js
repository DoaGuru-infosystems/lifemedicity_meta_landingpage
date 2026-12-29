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
 * TanStack Query hook for paginated/filtered Appointment Leads with
 * next-page prefetch, optimistic status updates, and delete mutation.
 */
export function useAppointmentLeads(params = { page: 1, limit: 10 }) {
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: queryKeys.appointmentLeads.list(params),
    queryFn: ({ signal }) => leadService.getAppointmentLeads(params, signal),
    placeholderData: keepPreviousData,
  })

  const leads = query.data?.appointments ?? []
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
        queryKey: queryKeys.appointmentLeads.list(nextParams),
        queryFn: ({ signal }) => leadService.getAppointmentLeads(nextParams, signal),
      })
    }
  }, [pagination.page, pagination.totalPages, query.isPlaceholderData, params, queryClient])

  const updateStatusMutation = useMutation({
    mutationFn: ({ id, status }) => leadService.updateAppointmentStatus(id, status),
    onMutate: async ({ id, status }) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.appointmentLeads.all })
      const previousLists = queryClient.getQueriesData({
        queryKey: queryKeys.appointmentLeads.all,
      })

      queryClient.setQueriesData({ queryKey: queryKeys.appointmentLeads.all }, (old) => {
        if (!old || !Array.isArray(old.appointments)) return old
        return {
          ...old,
          appointments: old.appointments.map((item) =>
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
      toast.error(error?.message || 'Failed to update appointment status')
    },
    onSuccess: () => {
      toast.success('Appointment status updated')
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.appointmentLeads.all })
      queryClient.invalidateQueries({ queryKey: queryKeys.stats })
    },
  })

  const deleteMutation = useMutation({
    mutationFn: (id) => leadService.deleteAppointment(id),
    onSuccess: () => {
      toast.success('Lead deleted')
      queryClient.invalidateQueries({ queryKey: queryKeys.appointmentLeads.all })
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

/**
 * Centralized TanStack Query key factory.
 */
export const queryKeys = {
  me: ['me'],
  popupLeads: {
    all: ['popup-leads'],
    list: (params) => ['popup-leads', 'list', params],
    detail: (id) => ['popup-leads', 'detail', id],
  },
  appointmentLeads: {
    all: ['appointment-leads'],
    list: (params) => ['appointment-leads', 'list', params],
    detail: (id) => ['appointment-leads', 'detail', id],
  },
  stats: ['stats'],
}

import { apiRequest } from './api'

/**
 * Authentication API service matching server/routes/authRoutes.js
 */
export const authService = {
  async login({ email, password, rememberMe = false }) {
    return apiRequest('/api/auth/login', {
      method: 'POST',
      body: { email, password, rememberMe },
    })
  },

  async me(signal) {
    return apiRequest('/api/auth/me', {
      method: 'GET',
      signal,
    })
  },

  async logout() {
    return apiRequest('/api/auth/logout', {
      method: 'POST',
    })
  },
}

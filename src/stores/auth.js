import { defineStore } from 'pinia'
import client from '../api/client'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: localStorage.getItem('token') || null,
  }),
  getters: {
    isLoggedIn: (state) => !!state.token,
  },
  actions: {
    async register(name, email, password) {
      const { data } = await client.post('/auth/register', { name, email, password })
      this.token = data.token
      localStorage.setItem('token', data.token)
    },
    async login(email, password) {
      const { data } = await client.post('/auth/login', { email, password })
      this.token = data.token
      localStorage.setItem('token', data.token)
    },
    logout() {
      this.token = null
      localStorage.removeItem('token')
    },
  },
})

import { create } from 'zustand'
import type { UserInfo, UserRole } from '@/types'

interface AuthState {
  token: string | null
  userInfo: UserInfo | null
  setToken: (token: string) => void
  setUserInfo: (info: UserInfo) => void
  logout: () => void
  isLoggedIn: () => boolean
  getRole: () => UserRole | null
}

export const useAuthStore = create<AuthState>((set, get) => ({
  token: localStorage.getItem('token'),
  userInfo: JSON.parse(localStorage.getItem('userInfo') || 'null'),

  setToken: (token: string) => {
    localStorage.setItem('token', token)
    set({ token })
  },

  setUserInfo: (info: UserInfo) => {
    localStorage.setItem('userInfo', JSON.stringify(info))
    set({ userInfo: info })
  },

  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
    set({ token: null, userInfo: null })
  },

  isLoggedIn: () => !!get().token,

  getRole: () => get().userInfo?.role || null,
}))

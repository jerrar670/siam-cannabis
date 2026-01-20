import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type UserRole = 'patient' | 'practitioner' | 'pharmacist' | 'admin'

interface User {
    id: string
    name: string
    email: string
    role: UserRole
}

interface AuthState {
    user: User | null
    isAuthenticated: boolean
    isAgeVerified: boolean
    login: (email: string, password: string, role?: UserRole) => Promise<boolean>
    logout: () => void
    verifyAge: () => void
}

// Mock users for demo
const mockUsers: Record<string, User & { password: string }> = {
    'patient@demo.com': {
        id: 'p1',
        name: 'สมชาย ใจดี',
        email: 'patient@demo.com',
        role: 'patient',
        password: 'demo123',
    },
    'admin@demo.com': {
        id: 'a1',
        name: 'Dr. สมหญิง รักษา',
        email: 'admin@demo.com',
        role: 'practitioner',
        password: 'admin123',
    },
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            user: null,
            isAuthenticated: false,
            isAgeVerified: false,

            login: async (email: string, password: string) => {
                const user = mockUsers[email]
                if (user && user.password === password) {
                    const { password: _, ...userData } = user
                    set({ user: userData, isAuthenticated: true })
                    return true
                }
                return false
            },

            logout: () => {
                set({ user: null, isAuthenticated: false })
            },

            verifyAge: () => {
                set({ isAgeVerified: true })
            },
        }),
        {
            name: 'siam-cannabis-auth',
            partialize: (state) => ({ isAgeVerified: state.isAgeVerified }),
        }
    )
)

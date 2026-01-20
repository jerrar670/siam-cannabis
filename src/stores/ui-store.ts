import { create } from 'zustand'

interface UIState {
    isMenuOpen: boolean
    isAgeModalOpen: boolean
    isAppLoaded: boolean
    toggleMenu: () => void
    setMenuOpen: (open: boolean) => void
    setAgeModalOpen: (open: boolean) => void
    setAppLoaded: (loaded: boolean) => void
}

export const useUIStore = create<UIState>((set) => ({
    isMenuOpen: false,
    isAgeModalOpen: true,
    isAppLoaded: false,
    toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
    setMenuOpen: (open: boolean) => set({ isMenuOpen: open }),
    setAgeModalOpen: (open: boolean) => set({ isAgeModalOpen: open }),
    setAppLoaded: (loaded: boolean) => set({ isAppLoaded: loaded }),
}))

import { create } from 'zustand'

interface UIState {
    isMenuOpen: boolean
    isAgeModalOpen: boolean
    toggleMenu: () => void
    setMenuOpen: (open: boolean) => void
    setAgeModalOpen: (open: boolean) => void
}

export const useUIStore = create<UIState>((set) => ({
    isMenuOpen: false,
    isAgeModalOpen: true,
    toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
    setMenuOpen: (open: boolean) => set({ isMenuOpen: open }),
    setAgeModalOpen: (open: boolean) => set({ isAgeModalOpen: open }),
}))

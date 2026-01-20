import { create } from 'zustand'

interface ScrollState {
    scrollY: number
    isScrolling: boolean
    direction: 'up' | 'down' | null
    setScrollY: (y: number) => void
    setIsScrolling: (isScrolling: boolean) => void
}

export const useScrollStore = create<ScrollState>((set, get) => ({
    scrollY: 0,
    isScrolling: false,
    direction: null,
    setScrollY: (y: number) => {
        const prevY = get().scrollY
        set({
            scrollY: y,
            direction: y > prevY ? 'down' : y < prevY ? 'up' : null,
        })
    },
    setIsScrolling: (isScrolling: boolean) => set({ isScrolling }),
}))

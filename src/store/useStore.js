import { create } from 'zustand'

export const useStore = create((set) => ({
  scrollProgress: 0,
  setScrollProgress: (scrollProgress) => set({ scrollProgress }),
  isLoaded: false,
  setIsLoaded: (isLoaded) => set({ isLoaded }),
}))

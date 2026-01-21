'use client';

import { create } from 'zustand';

interface BalanceStore {
    balance: number;
    setBalance: (balance: number) => void;
    increment: () => void;
    decrement: () => void;
}

export const useBalanceStore = create<BalanceStore>((set) => ({
    balance: 0,
    setBalance: (balance) => set({ balance }),
    increment: () => set((state) => ({ balance: state.balance + 1 })),
    decrement: () => set((state) => ({ balance: state.balance - 1 })),
}));

'use client';

import { useBalanceStore } from '../stores/balanceStore';

export const useBalance = () => {
    const balance = useBalanceStore((state) => state.balance);
    return balance;
};
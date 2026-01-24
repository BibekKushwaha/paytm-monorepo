import React from 'react';
import { SendCard } from '../../../components/sendMoneyCard';
import P2PTransactionCard from '../../../components/p2pTransactionCard';
import { getServerSession } from 'next-auth';
import { authOptions } from '../../lib/auth';
import { prisma } from '@repo/db';

async function getP2PTransactions() {
    const session = await getServerSession(authOptions);
    console.log("SESSION USER ID:", session?.user?.id);
    if (!session?.user?.id) return [];
    const txns = await prisma.p2PTransfer.findMany({
        where: {
            fromUserId: Number(session.user.id)
        }
    });
    console.log('Fetched transactions:', txns);
    return txns.map(t => ({
        time: t.timestamp,
        amount: t.amount,
        status: "Success",
        provider: "P2P"
    }));
}

export default async function P2PTransfer() {
    const transactions = await getP2PTransactions();

    return (
        <div className="w-full grid grid-cols-1 md:grid-cols-2 place-items-center h-screen p-4 gap-4">
            <SendCard />
            <div className="w-full flex justify-center">
                <P2PTransactionCard transactions={transactions} />
            </div>
        </div>
    );
}
"use client";
import React from 'react';
import { useBalance } from "@repo/store/useBalance";

const page = () => {
  const balance = useBalance();
  return (
    <div className='text-4xl text-red-400'>Paytm</div>
  )
}

export default page



// 'use client';

// import { useBalance } from '@repo/store/useBalance';

// export const BalanceDisplay = () => {
//   const balance = useBalance();

//   return <span>Balance: {balance}</span>;
// };

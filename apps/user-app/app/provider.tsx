"use client"

import { SessionProvider } from "next-auth/react";

console.log(sessionStorage);



export const Providers = ({ children }: { children: React.ReactNode }) => {
    return <SessionProvider>

        
        {children}
    </SessionProvider>
}

"use client"
import { signIn, signOut, useSession } from "next-auth/react";
import { redirect } from "next/navigation";

export default function Page() {
  const session = useSession();
  if (session?.data?.user) {
    redirect('/dashboard')
  } else {
    redirect('/api/auth/signin')
  }
}
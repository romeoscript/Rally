import { auth } from '@/lib/auth'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import React from 'react'

export default function SignOutForm(
   { children }: React.PropsWithChildren<unknown>
) {
   return (
      <form action={async () => {
         'use server'
         await auth.api.signOut({
            headers: await headers()
         })
         redirect("/")
      }} className="relative bg-[#140F0C] border-2 border-[#F29C61] rounded-2xl p-2 shadow-xl overflow-hidden">
         <div className="absolute inset-0 bg-[url('/crypto-pattern.svg')] opacity-10 pointer-events-none rounded-2xl"></div>
         <div className="relative z-10">
            {children}
         </div>
      </form>
   )
}

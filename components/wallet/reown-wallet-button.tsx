// components/wallet/reown-wallet-button.tsx
'use client'

import { useAppKit, useAppKitAccount } from '@reown/appkit/react'
import { useLanguage } from "@/contexts/language-context"
import { useEffect, useState } from 'react'
import { updateWalletAddress, updateBalances } from "@/actions/wallet-actions"
import { getWalletBalances } from "@/lib/solana/sol-utils"

interface ReownWalletButtonProps {
  text?: string
  className?: string
}

export default function ReownWalletButton({ text, className }: ReownWalletButtonProps) {
  const { t } = useLanguage()
  const { open } = useAppKit()
  const { address, isConnected, status } = useAppKitAccount()
  const [isLoading, setIsLoading] = useState(false)

  // Handle wallet connection changes
  useEffect(() => {
    if (isConnected && address) {
      console.log('Wallet connected:', address)
      handleWalletConnected(address)
    }
  }, [isConnected, address])

  const handleWalletConnected = async (walletAddress: string) => {
    setIsLoading(true)
    try {
      await updateWalletAddress(walletAddress)
      const balances = await getWalletBalances(walletAddress)
      const rptBalance = balances.find((b) => b.symbol === "RPT")
      if (rptBalance) {
        await updateBalances(parseFloat(rptBalance.balance))
      }
    } catch (error) {
      console.error('Failed to setup wallet:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const buttonText = text || t.dashboard.connectWallet

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-2">
        <div className="bg-[#1A1D2E] rounded-lg px-4 py-2 border border-[#323232]">
          <p className="text-sm text-gray-400">Connected</p>
          <p className="text-[#FA9B51] font-mono mt-1">
            {address?.substring(0, 4)}...{address?.substring(address.length - 4)}
          </p>
        </div>
        <button
          onClick={() => open()}
          className="bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] text-black font-bold px-4 py-2 rounded-lg hover:scale-105 transition-all"
        >
          Settings
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={() => open()}
      className={`bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] hover:from-[#FF8A3D] hover:to-[#FA9B51] text-black font-bold font-plex px-6 py-3 rounded-lg hover:scale-105 transition-all duration-300 flex items-center gap-2 shadow-lg shadow-[#FA9B51]/25 ${className || ""}`}
      disabled={status === 'connecting'}
    >
      {status === 'connecting' ? (
        <>
          <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
          Connecting...
        </>
      ) : (
        <>
          <span>📱</span>
          {buttonText}
        </>
      )}
    </button>
  )
}
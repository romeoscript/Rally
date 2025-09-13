'use client'

import React, { useState, useEffect } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { useWalletModal } from '@solana/wallet-adapter-react-ui'
import { Connection, PublicKey, Transaction, SystemProgram, LAMPORTS_PER_SOL } from '@solana/web3.js'
import { createTransferInstruction, getAssociatedTokenAddress, createAssociatedTokenAccountInstruction } from '@solana/spl-token'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { X, Wallet, ExternalLink, Copy, Check } from 'lucide-react'
import { toast } from 'sonner'
import { DONATION_WALLET, TOKEN_ADDRESSES, generateSolanaPayURI, getTokenInfo } from '@/lib/crypto-donation-config'

interface PurchaseModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess?: (txHash: string) => void
}

type SupportedCurrency = 'SOL' | 'USDC' | 'USDT'

export default function PurchaseModal({ isOpen, onClose, onSuccess }: PurchaseModalProps) {
  const { publicKey, connected, signTransaction } = useWallet()
  const { setVisible: setWalletModalVisible } = useWalletModal()
  
  const [amount, setAmount] = useState('')
  const [currency, setCurrency] = useState<SupportedCurrency>('SOL')
  const [isLoading, setIsLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [prices, setPrices] = useState({
    SOL: 100, // Placeholder price
    USDC: 1,
    USDT: 1
  })

  // Get current prices (you can integrate with a real price API)
  useEffect(() => {
    // This is a placeholder - integrate with your price API
    setPrices({
      SOL: 100,
      USDC: 1,
      USDT: 1
    })
  }, [])

  if (!isOpen) return null

  const handleConnectWallet = () => {
    if (!connected) {
      setWalletModalVisible(true)
    }
  }

  const handleDonate = async () => {
    if (!publicKey || !signTransaction) {
      toast.error('Please connect your wallet first')
      return
    }

    if (!amount || parseFloat(amount) <= 0) {
      toast.error('Please enter a valid amount')
      return
    }

    setIsLoading(true)

    try {
      const connection = new Connection(process.env.NEXT_PUBLIC_SOLANA_RPC_URL || 'https://api.devnet.solana.com')
      const donationAmount = parseFloat(amount)
      const donationWallet = new PublicKey(DONATION_WALLET)

      let transaction: Transaction

      if (currency === 'SOL') {
        // SOL transfer
        const lamports = Math.floor(donationAmount * LAMPORTS_PER_SOL)
        
        transaction = new Transaction().add(
          SystemProgram.transfer({
            fromPubkey: publicKey,
            toPubkey: donationWallet,
            lamports
          })
        )
    } else {
        // SPL token transfer (USDC/USDT)
        const tokenMint = new PublicKey(TOKEN_ADDRESSES[currency])
        const tokenInfo = getTokenInfo(currency)
        const tokenAmount = Math.floor(donationAmount * Math.pow(10, tokenInfo.decimals))
        
        // Get or create associated token account
        const fromTokenAccount = await getAssociatedTokenAddress(tokenMint, publicKey)
        const toTokenAccount = await getAssociatedTokenAddress(tokenMint, donationWallet)

        // Check if recipient has token account, create if not
        const toTokenAccountInfo = await connection.getAccountInfo(toTokenAccount)
        if (!toTokenAccountInfo) {
          transaction = new Transaction().add(
            createAssociatedTokenAccountInstruction(
              publicKey, // payer
              toTokenAccount, // ata
              donationWallet, // owner
              tokenMint // mint
            )
          )
        } else {
          transaction = new Transaction()
        }

        transaction.add(
          createTransferInstruction(
            fromTokenAccount,
            toTokenAccount,
            publicKey,
            tokenAmount
          )
        )
      }

      // Set recent blockhash and fee payer
      const { blockhash } = await connection.getLatestBlockhash()
      transaction.recentBlockhash = blockhash
      transaction.feePayer = publicKey

      // Sign and send transaction
      const signedTransaction = await signTransaction(transaction)
      const txHash = await connection.sendRawTransaction(signedTransaction.serialize())

      toast.success('Donation sent successfully!')
      onSuccess?.(txHash)
      onClose()
    } catch (error: any) {
      console.error('Donation failed:', error)
      toast.error(`Donation failed: ${error.message}`)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(DONATION_WALLET)
      setCopied(true)
      toast.success('Address copied to clipboard!')
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      toast.error('Failed to copy address')
    }
  }

  const generateQRCode = () => {
    const qrUri = generateSolanaPayURI(parseFloat(amount) || 0, currency)
    return qrUri
  }

  const usdAmount = parseFloat(amount) * (prices[currency] || 1)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="relative max-w-md w-full bg-[#1A1D2E] border border-[#323232] rounded-xl shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#323232]">
          <h2 className="text-xl font-bold text-white">Support RallyPoint</h2>
                  <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
                  >
            <X size={20} />
                  </button>
                </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {!connected ? (
                <div className="text-center">
              <Wallet size={48} className="mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Connect Your Wallet</h3>
              <p className="text-gray-400 mb-4">
                Connect your Solana wallet to make a donation
              </p>
              <Button
                onClick={handleConnectWallet}
                className="bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] text-black font-bold px-6 py-3 rounded-lg hover:scale-105 transition-all"
              >
                <Wallet size={18} className="mr-2" />
                Connect Wallet
              </Button>
              </div>
            ) : (
            <>
              {/* Amount Input */}
          <div className="space-y-2">
                <Label htmlFor="amount" className="text-white">Amount</Label>
                <div className="flex gap-2">
            <Input
                    id="amount"
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="flex-1 bg-[#252837] border-[#323232] text-white"
                  />
                  <Select value={currency} onValueChange={(value: SupportedCurrency) => setCurrency(value)}>
                    <SelectTrigger className="w-24 bg-[#252837] border-[#323232] text-white">
                      <SelectValue />
                </SelectTrigger>
                    <SelectContent className="bg-[#1A1D2E] border-[#323232]">
                      <SelectItem value="SOL" className="text-white hover:bg-[#252837]">SOL</SelectItem>
                      <SelectItem value="USDC" className="text-white hover:bg-[#252837]">USDC</SelectItem>
                      <SelectItem value="USDT" className="text-white hover:bg-[#252837]">USDT</SelectItem>
                </SelectContent>
              </Select>
            </div>
                {amount && (
                  <p className="text-sm text-gray-400">
                    ≈ ${usdAmount.toFixed(2)} USD
                  </p>
                )}
              </div>

              {/* Donation Address */}
              <div className="space-y-2">
                <Label className="text-white">Donation Address</Label>
                <div className="flex items-center gap-2 p-3 bg-[#252837] border border-[#323232] rounded-lg">
                  <code className="flex-1 text-sm text-gray-300 font-mono">
                    {DONATION_WALLET.slice(0, 8)}...{DONATION_WALLET.slice(-8)}
                  </code>
                  <button
                    onClick={handleCopyAddress}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                  </button>
            </div>
          </div>

              {/* QR Code for Mobile */}
              <div className="text-center">
                <p className="text-sm text-gray-400 mb-2">Or scan with your mobile wallet:</p>
                <div className="bg-white p-4 rounded-lg inline-block">
                  {/* QR Code would go here - you can use a QR code library */}
                  <div className="w-32 h-32 bg-gray-200 rounded flex items-center justify-center">
                    <span className="text-gray-500 text-xs">QR Code</span>
                  </div>
              </div>
          </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
          <Button
            onClick={handleDonate}
                  disabled={!amount || isLoading}
                  className="flex-1 bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] text-black font-bold px-6 py-3 rounded-lg hover:scale-105 transition-all disabled:opacity-50"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin mr-2" />
                      Processing...
                    </>
                  ) : (
                    `Donate ${amount || '0'} ${currency}`
            )}
          </Button>
              </div>

              {/* Explorer Link */}
              <div className="text-center">
                <a
                  href={`https://solscan.io/account/${DONATION_WALLET}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[#FA9B51] hover:text-[#FF8A3D] transition-colors"
                >
                  View on Solscan
                  <ExternalLink size={14} />
                </a>
              </div>
            </>
          )}
            </div>
          </div>
        </div>
  )
}
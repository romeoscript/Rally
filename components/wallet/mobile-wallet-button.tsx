'use client'

// components/wallet/mobile-wallet-button.tsx - CUSTOM SOLUTION THAT WORKS
import { useState, useEffect } from 'react'
import { X, Wallet } from 'lucide-react'

interface MobileWalletButtonProps {
  text?: string
  className?: string
  onConnect?: (walletAddress: string) => void
}

const WALLETS = [
  {
    name: 'Phantom',
    icon: '👻',
    id: 'phantom',
    mobileDeepLink: 'phantom://v1/connect',
    desktopLink: 'https://phantom.app/',
    installUrl: {
      ios: 'https://apps.apple.com/app/phantom-solana-wallet/id1598432977',
      android: 'https://play.google.com/store/apps/details?id=app.phantom'
    }
  },
  {
    name: 'Solflare',
    icon: '🟡',
    id: 'solflare',
    mobileDeepLink: 'solflare://v1/connect',
    desktopLink: 'https://solflare.com/',
    installUrl: {
      ios: 'https://apps.apple.com/app/solflare/id1580902717',
      android: 'https://play.google.com/store/apps/details?id=com.solflare.mobile'
    }
  },
  {
    name: 'Trust Wallet',
    icon: '🔵',
    id: 'trust',
    mobileDeepLink: 'trust://wallet_connect',
    desktopLink: 'https://trustwallet.com/',
    installUrl: {
      ios: 'https://apps.apple.com/app/trust-wallet/id1288339409',
      android: 'https://play.google.com/store/apps/details?id=com.wallet.crypto.trustapp'
    }
  },
  {
    name: 'Coinbase Wallet',
    icon: '🔷',
    id: 'coinbase',
    mobileDeepLink: 'cbwallet://dapp',
    desktopLink: 'https://wallet.coinbase.com/',
    installUrl: {
      ios: 'https://apps.apple.com/app/coinbase-wallet/id1278383455',
      android: 'https://play.google.com/store/apps/details?id=org.toshi'
    }
  }
]

export default function MobileWalletButton({ text, className, onConnect }: MobileWalletButtonProps) {
  const [showModal, setShowModal] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    setIsMobile(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent))
    
    // Check for existing Solana wallet connections
    const checkExistingConnection = async () => {
      if (typeof window !== 'undefined' && window.solana) {
        try {
          if (window.solana.isConnected) {
            const publicKey = window.solana.publicKey?.toString()
            if (publicKey && onConnect) {
              onConnect(publicKey)
            }
          }
        } catch (error) {
          console.log('No existing connection')
        }
      }
    }
    
    checkExistingConnection()
  }, [onConnect])

  const handleWalletConnect = async (wallet: typeof WALLETS[0]) => {
    setIsConnecting(true)
    setSelectedWallet(wallet.id)

    try {
      if (isMobile) {
        // Mobile deep link approach
        const appUrl = encodeURIComponent(window.location.origin)
        const deepLink = `${wallet.mobileDeepLink}?app_url=${appUrl}`
        
        // Store connection attempt
        localStorage.setItem('wallet_connection_attempt', JSON.stringify({
          wallet: wallet.id,
          timestamp: Date.now()
        }))

        // Try to open the wallet app
        window.location.href = deepLink
        
        // Fallback: Show install prompt after delay
        setTimeout(() => {
          const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
          const installUrl = isIOS ? wallet.installUrl.ios : wallet.installUrl.android
          
          if (confirm(`${wallet.name} not found. Install it?`)) {
            window.open(installUrl, '_blank')
          }
          setIsConnecting(false)
          setSelectedWallet(null)
        }, 3000)
        
      } else {
        // Desktop approach - try to connect directly
        if (wallet.id === 'phantom' && window.solana?.isPhantom) {
          const response = await window.solana.connect()
          const publicKey = response.publicKey.toString()
          onConnect?.(publicKey)
          setShowModal(false)
        } else if (wallet.id === 'solflare' && window.solflare) {
          await window.solflare.connect()
          const publicKey = window.solflare.publicKey.toString()
          onConnect?.(publicKey)
          setShowModal(false)
        } else {
          // Wallet not installed - redirect to extension store
          window.open(wallet.desktopLink, '_blank')
        }
      }
    } catch (error) {
      console.error('Wallet connection failed:', error)
    }
    
    setIsConnecting(false)
    setSelectedWallet(null)
  }

  // Check for successful connection on page focus (mobile return)
  useEffect(() => {
    const handleFocus = async () => {
      const attempt = localStorage.getItem('wallet_connection_attempt')
      if (attempt) {
        try {
          const { timestamp } = JSON.parse(attempt)
          // Only check if attempt was recent (within 2 minutes)
          if (Date.now() - timestamp < 120000) {
            // Try to connect to wallet
            if (window.solana?.isConnected) {
              const publicKey = window.solana.publicKey?.toString()
              if (publicKey && onConnect) {
                onConnect(publicKey)
                setShowModal(false)
                localStorage.removeItem('wallet_connection_attempt')
              }
            }
          }
        } catch (error) {
          console.log('Connection check failed')
        }
      }
    }

    window.addEventListener('focus', handleFocus)
    return () => window.removeEventListener('focus', handleFocus)
  }, [onConnect])

  return (
    <>
      {/* Main Button */}
      <button
        onClick={() => setShowModal(true)}
        className={`bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] hover:from-[#FF8A3D] hover:to-[#FA9B51] text-black font-bold font-plex px-6 py-3 rounded-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-[#FA9B51]/25 ${className || ""}`}
        disabled={isConnecting}
      >
        {isConnecting ? (
          <>
            <div className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
            Connecting...
          </>
        ) : (
          <>
            <Wallet size={18} />
            {text || "Connect Wallet"}
          </>
        )}
      </button>

      {/* Custom Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="relative max-w-md w-full bg-[#1A1D2E] border border-[#323232] rounded-xl shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#323232]">
              <h2 className="text-xl font-bold text-white">Connect Wallet</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Wallet List */}
            <div className="p-6">
              <p className="text-gray-400 text-sm mb-4">
                Choose your preferred wallet to connect:
              </p>
              
              <div className="space-y-3">
                {WALLETS.map((wallet) => (
                  <button
                    key={wallet.id}
                    onClick={() => handleWalletConnect(wallet)}
                    disabled={isConnecting}
                    className="w-full p-4 rounded-lg border border-[#323232] bg-[#252837] hover:border-[#FA9B51] hover:scale-[1.02] transition-all flex items-center gap-3 disabled:opacity-50"
                  >
                    <span className="text-2xl">{wallet.icon}</span>
                    <div className="flex-1 text-left">
                      <div className="text-white font-medium">{wallet.name}</div>
                      <div className="text-gray-400 text-xs">
                        {isMobile ? 'Tap to open app' : 'Click to connect'}
                      </div>
                    </div>
                    {selectedWallet === wallet.id && isConnecting && (
                      <div className="w-4 h-4 border-2 border-[#FA9B51]/20 border-t-[#FA9B51] rounded-full animate-spin" />
                    )}
                  </button>
                ))}
              </div>

              <div className="mt-6 p-4 bg-[#252837] rounded-lg border border-[#323232]">
                <h3 className="text-white font-medium mb-2">What happens next?</h3>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>• {isMobile ? 'Your wallet app will open' : 'Connect your wallet extension'}</li>
                  <li>• Approve the connection request</li>
                  <li>• {isMobile ? 'Return to this page' : 'Start using RallyPoint'}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
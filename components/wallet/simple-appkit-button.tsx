'use client'

// components/wallet/simple-appkit-button.tsx - FIXED STYLING & NO QR CODE
import { useEffect, useState } from 'react'

interface SimpleAppKitButtonProps {
  text?: string
  className?: string
}

export default function SimpleAppKitButton({ text, className }: SimpleAppKitButtonProps) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    
    // Apply custom CSS to override AppKit styles completely
    if (isClient) {
      const style = document.createElement('style')
      style.textContent = `
        /* Hide QR Code option completely */
        appkit-button [data-testid="wui-qr-code"],
        appkit-button button[aria-label*="QR"],
        appkit-button *[data-variant="accent"],
        w3m-connect-qr-widget,
        w3m-qr-code {
          display: none !important;
        }
        
        /* Force orange button styling */
        appkit-button {
          --w3m-accent: #FA9B51 !important;
          --w3m-color-mix: #FA9B51 !important;
          --w3m-color-mix-strength: 20 !important;
          width: 100% !important;
        }
        
        appkit-button button {
          background: linear-gradient(to right, #FA9B51, #FF8A3D) !important;
          color: #000000 !important;
          font-weight: 700 !important;
          border-radius: 8px !important;
          padding: 12px 24px !important;
          font-family: var(--font-ibm-plex-sans), sans-serif !important;
          box-shadow: 0 4px 15px rgba(250, 155, 81, 0.25) !important;
          transition: all 0.3s ease !important;
          border: none !important;
          font-size: 16px !important;
          width: 100% !important;
          min-height: 48px !important;
        }
        
        appkit-button button:hover {
          background: linear-gradient(to right, #FF8A3D, #FA9B51) !important;
          transform: scale(1.05) !important;
        }
        
        /* Override any blue colors */
        appkit-button button,
        appkit-button button * {
          background-color: transparent !important;
          color: #000000 !important;
        }
        
        /* Fix z-index for modal */
        w3m-modal, 
        appkit-modal, 
        [data-testid="w3m-modal"],
        appkit-modal-router {
          z-index: 999999 !important;
        }
        
        w3m-modal-overlay, 
        appkit-modal-overlay {
          z-index: 999998 !important;
        }
        
        /* Hide WalletConnect QR option in modal */
        w3m-connector-list [data-connector-id="walletConnect"],
        appkit-connector-list [data-connector-id="walletConnect"] {
          display: none !important;
        }
      `
      document.head.appendChild(style)
      
      return () => {
        if (document.head.contains(style)) {
          document.head.removeChild(style)
        }
      }
    }
  }, [isClient])

  if (!isClient) {
    return (
      <button className={`bg-gradient-to-r from-[#FA9B51] to-[#FF8A3D] hover:from-[#FF8A3D] hover:to-[#FA9B51] text-black font-bold font-plex px-6 py-3 rounded-lg hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-[#FA9B51]/25 w-full min-h-[48px] ${className || ""}`}>
        <span>📱</span>
        {text || "Connect Wallet"}
      </button>
    )
  }

  // Use AppKit's built-in web component with heavy style overrides
  return (
    <div className={`w-full ${className || ""}`} style={{ zIndex: 1000 }}>
      <appkit-button 
        size="md"
        label={text || "Connect Wallet"}
        loadingLabel="Connecting..."
      />
    </div>
  )
}
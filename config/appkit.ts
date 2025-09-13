// config/appkit.ts - REMOVE WALLETCONNECT QR CODE
import { createAppKit } from '@reown/appkit/react'
import { SolanaAdapter } from '@reown/appkit-adapter-solana/react'
import { solana, solanaTestnet, solanaDevnet } from '@reown/appkit/networks'

// Get projectId from Reown Dashboard
export const projectId = process.env.NEXT_PUBLIC_REOWN_PROJECT_ID || 'your-project-id-here'

if (!process.env.NEXT_PUBLIC_REOWN_PROJECT_ID) {
  console.warn('NEXT_PUBLIC_REOWN_PROJECT_ID is not defined, using placeholder')
}

// Ensure we have a valid project ID
if (projectId === 'your-project-id-here') {
  console.warn('Using placeholder project ID. Please set NEXT_PUBLIC_REOWN_PROJECT_ID in your environment variables.')
}

// Choose networks based on environment
export const networks = process.env.NODE_ENV === 'production' 
  ? [solana] 
  : [solanaDevnet]

// Set up Solana Adapter
export const solanaAdapter = new SolanaAdapter({
  networks
})

// App metadata
const metadata = {
  name: 'RallyPoint',
  description: 'RallyPoint Token Sale Platform',
  url: process.env.NODE_ENV === 'production' ? 'https://www.rallypointtoken.com' : 'http://localhost:3000',
  icons: [process.env.NODE_ENV === 'production' ? 'https://www.rallypointtoken.com/logo.png' : 'http://localhost:3000/logo.svg']
}

// Create and export AppKit modal - SOLANA ONLY
export const modal = createAppKit({
  adapters: [solanaAdapter],
  projectId,
  networks,
  defaultNetwork: process.env.NODE_ENV === 'production' ? solana : solanaDevnet,
  metadata,
  features: {
    analytics: true,
    email: false,        // Disable email login
    socials: [],         // Disable social logins  
    onramp: false,       // Disable buy crypto
    swaps: false,        // Disable swaps
    history: false       // Disable transaction history
  },
  themeMode: 'dark',
  themeVariables: {
    '--w3m-color-mix': '#FA9B51',
    '--w3m-accent': '#FA9B51',
    '--w3m-border-radius-master': '8px',
    '--w3m-z-index': '999999'
  },
  // Solana-only configuration
  wallets: {
    includeDefaultWallets: true,
    excludeWalletIds: ['c57ca95b47569778a828d19178114f4db188b89e763c58979eac9c938dfdce3'] // Exclude WalletConnect
  }
})

// Export the modal instance
export default modal
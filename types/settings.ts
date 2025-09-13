export type ConnectedWallet = {
  id: string
  address: string
  network: string
  isPrimary: boolean
  status: "CONNECTED" | "DISCONNECTED" | "PENDING"
}

export type UserSettingsData = {
  email: string
  name?: string | null
  phone?: string | null
  referralCode?: string | null
  wallets: ConnectedWallet[]
}

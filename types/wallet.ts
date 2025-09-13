export interface ConnectedWallet {
  id: string;
  address: string;
  network: string;
  isPrimary: boolean;
  status: "CONNECTED" | "DISCONNECTED";
}

export type SalesHistoryItem = {
  receiver: any;
  amount: number;
  signature: string;
  transactionLink: string;
  addressLink: string;
};

export interface GlobalState {
  salesHistory: SalesHistoryItem[];
  balance: number;
}

export interface RootState {
  globalStates: GlobalState;
}

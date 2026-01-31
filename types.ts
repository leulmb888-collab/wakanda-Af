
export enum GameType {
  KENO = 'keno',
  MINES = 'mines',
  CRASH = 'crash',
  SPORTS = 'sports'
}

export enum TransactionType {
  DEPOSIT = 'deposit',
  WITHDRAWAL = 'withdrawal',
  BET = 'bet',
  WIN = 'win'
}

export enum Status {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  APPROVED = 'approved',
  REJECTED = 'rejected'
}

export interface User {
  id: string;
  wp_user_id: number;
  username: string;
  balance: number;
  total_deposited: number;
  total_won: number;
  total_bet: number;
}

export interface GameSession {
  id: string;
  game: GameType;
  bet_amount: number;
  win_amount: number;
  result: 'win' | 'loss';
  created_at: string;
  details: any;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  status: Status;
  method?: string;
  created_at: string;
}


import { User, GameType, Status, TransactionType, GameSession, Transaction } from './types';

class NeonMockStore {
  private static instance: NeonMockStore;
  private user: User = {
    id: 'user-777',
    wp_user_id: 1,
    username: 'DemoPlayer',
    balance: 5000,
    total_deposited: 5000,
    total_won: 0,
    total_bet: 0
  };

  private sessions: GameSession[] = [];
  private transactions: Transaction[] = [];

  private constructor() {
    this.load();
  }

  public static getInstance(): NeonMockStore {
    if (!NeonMockStore.instance) {
      NeonMockStore.instance = new NeonMockStore();
    }
    return NeonMockStore.instance;
  }

  private load() {
    const data = localStorage.getItem('neon_gaming_data');
    if (data) {
      const parsed = JSON.parse(data);
      this.user = parsed.user;
      this.sessions = parsed.sessions;
      this.transactions = parsed.transactions;
    }
  }

  private save() {
    localStorage.setItem('neon_gaming_data', JSON.stringify({
      user: this.user,
      sessions: this.sessions,
      transactions: this.transactions
    }));
  }

  public getUser(): User { return this.user; }

  public getSessions(): GameSession[] { return [...this.sessions].reverse(); }

  public getTransactions(): Transaction[] { return [...this.transactions].reverse(); }

  public recordBet(game: GameType, amount: number) {
    if (this.user.balance < amount) throw new Error('Insufficient balance');
    
    this.user.balance -= amount;
    this.user.total_bet += amount;
    
    const trx: Transaction = {
      id: `trx-${Date.now()}`,
      type: TransactionType.BET,
      amount: -amount,
      status: Status.COMPLETED,
      created_at: new Date().toISOString()
    };
    
    this.transactions.push(trx);
    this.save();
  }

  public recordWin(game: GameType, betAmount: number, winAmount: number, details: any) {
    if (winAmount > 0) {
      this.user.balance += winAmount;
      this.user.total_won += winAmount;
      
      const trx: Transaction = {
        id: `trx-win-${Date.now()}`,
        type: TransactionType.WIN,
        amount: winAmount,
        status: Status.COMPLETED,
        created_at: new Date().toISOString()
      };
      this.transactions.push(trx);
    }

    const session: GameSession = {
      id: `session-${Date.now()}`,
      game,
      bet_amount: betAmount,
      win_amount: winAmount,
      result: winAmount > 0 ? 'win' : 'loss',
      created_at: new Date().toISOString(),
      details
    };
    
    this.sessions.push(session);
    this.save();
    return session;
  }

  public deposit(amount: number, method: string) {
    const trx: Transaction = {
      id: `dep-${Date.now()}`,
      type: TransactionType.DEPOSIT,
      amount,
      status: Status.PENDING,
      method,
      created_at: new Date().toISOString()
    };
    this.transactions.push(trx);
    this.save();
    return trx;
  }
}

export const neonStore = NeonMockStore.getInstance();

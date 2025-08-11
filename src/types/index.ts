export interface Participant {
  id: string;
  name: string;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  paidBy: string; // participant id
  createdAt: Date;
}

export interface Settlement {
  from: string; // participant name
  to: string; // participant name
  amount: number;
}

export interface AppState {
  participants: Participant[];
  expenses: Expense[];
}

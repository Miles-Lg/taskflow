class BankAccount {
  // Exo. 1
  accountNumber: string;
  owner: string;
  balance: number;

  // Exo. 2
  constructor(accountNumber: string, owner: string, balance: number) {
    this.accountNumber = accountNumber;
    this.owner = owner;
    this.balance = balance;
  }

  // Exo. 3
  deposit(amount: number): void {
    this.balance += amount;
  }

  displayBalance(): void {
    console.log(`Available Balance : XAF ${this.balance} `);
  }
}

// Exo. 4
const newAccount = new BankAccount("ACC-2026-001", "John Smith", 50000);
newAccount.deposit(15000);
newAccount.displayBalance();

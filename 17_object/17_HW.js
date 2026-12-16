// 2. Создайте класс BankAccount с полем для баланса. Добавьте методы для пополнения, снятия денег и получения текущего баланса.
// Запретите пополнение на отрицательную сумму и снятие суммы больше баланса.

//Сюда не смотрим, это ИИ сгенерил

class BankAccount {
  constructor(balance) {
    this.balance = balance;
    this.deposit = function (amount) {
      if (amount > 0) {
        this.balance += amount;
        console.log(`Your new balance is ${this.balance}`);
        return true;
      } else {
        console.log("You can not deposit negative sum");
        return false;
    
      }
    };
    

    this.withdraw = function (amount) {
      if (amount > 0 && amount <= this.balance) {
        this.balance -= amount;
        console.log(`Your new balance is ${this.balance}`);
        return true;
      } else {
        console.log("You can not withdraw more than your balance");
        return false;
      }
    };
  }
}


p1 = new BankAccount(20);
p1.deposit(123);
p1.withdraw(30);

p2 = new BankAccount();
p2.deposit(456);
p2.withdraw(500)
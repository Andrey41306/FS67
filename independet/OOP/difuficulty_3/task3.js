// Задание 3. Банковский счёт
// Создайте класс BankAccount с приватным полем #balance (начальное значение передаётся
//      в конструкторе). Добавьте методы:
// • deposit(amount) — пополнение счёта;
// • withdraw(amount) — снятие денег; если средств недостаточно, выведите сообщение об ошибке;
// • getBalance() — возвращает текущий баланс.
// Проверьте работу: пополните счёт, снимите часть суммы, 
// попробуйте снять больше, чем есть на счёте.


class BankAccount{
    #balance;
    constructor() {
        this.#balance = 0;
    }
    get balance(){
        return this.#balance;
    }
    set balance(balance){
        this.#balance=balance;
    }

    deposit(amount){
        this.balance+=amount;
    }

    withdraw(amount){
        if (amount<=this.balance) this.balance-=amount; 
    }
    
    getBalance(){
        return this.#balance;
    }
    
}


const p1 = new BankAccount();
console.log(p1.getBalance());
p1.deposit(123);
console.log(p1.getBalance());
p1.withdraw(23);
console.log(p1.getBalance());
p1.withdraw(200);
console.log(p1.getBalance());

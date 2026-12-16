class BankAccount {
  #ballance; //обьявление приватного поля
  constructor(ammount) {
    this.#ballance = BankAccount.checkAmmountInit(ammount);
    console.log(`----------\nОткрытие нового счета. Остаток: ${this.ballance} `);
  }

  static checkAmmountInit(ammount) { //принадлежит только классу, Требуется только при создании экземплята
//    let res;
 //   res = 0;
    if (Number.isFinite(ammount)) {
      return ammount;
    }else{return 0}

  }

  get ballance() {
    return this.#ballance;
  }
  set ballance(ammount) {
    this.#ballance = ammount;
  }
}

BankAccount.prototype.withdraw = function (ammount) {
  if (checkAmmount(ammount)) {
    console.log(`---------- \nЗапрос вывода средств. Остаток: ${this.ballance}`)
    if (this.ballance < ammount) {
      console.log(`Сумма ${ammount} превышает остаток на счету.`);
      ammount=0;
    } else {
      this.ballance -= ammount;
    }
    console.log(`Снято ${ammount} Остаток: ${this.ballance}`);
  }
};

BankAccount.prototype.deposit = function (ammount) {
    console.log(`---------- \nЗапрос внесения средств. Остаток: ${this.ballance}`)
  if (checkAmmount(ammount)) {
    this.ballance += ammount;
  }
  console.log(`Внесено: ${ammount}, Остаток: ${this.ballance}`);
};

function checkAmmount(ammount) {
  if (Number.isFinite(ammount) && ammount > 0) {
    return true;
  } else {
    console.log("Необходимо ввести положительное число");
    return false;
  }
}

p1 = new BankAccount(20);
p1.deposit(123);
p1.withdraw(30);

p2 = new BankAccount();
p2.deposit(456);
p2.withdraw(500)

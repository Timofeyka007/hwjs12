const user = {
  name: 'Mango',
  age: 20,
  hobby: 'html',
  premium: true,
};

user.mood = 'happy';
user.hobby = 'skydiving';
user.premium = false;

console.log('Завдання 1');
for (const key of Object.keys(user)) {
  console.log(`${key}:${user[key]}`);
}

const countProps = function (obj) {
  return Object.keys(obj).length;
};

console.log('Завдання 2');
console.log(countProps({}));
console.log(countProps({ name: 'Mango', age: 2 }));
console.log(countProps({ mail: 'poly@mail.com', isOnline: true, score: 500 }));

const findBestEmployee = function (employees) {
  let bestEmployee = '';
  let maxTasks = 0;

  for (const [name, tasks] of Object.entries(employees)) {
    if (tasks > maxTasks) {
      maxTasks = tasks;
      bestEmployee = name;
    }
  }

  return bestEmployee;
};

console.log('Завдання 3');
console.log(
  findBestEmployee({
    ann: 29,
    david: 35,
    helen: 1,
    lorence: 99,
  }),
);
console.log(
  findBestEmployee({
    poly: 12,
    mango: 17,
    ajax: 4,
  }),
);
console.log(
  findBestEmployee({
    lux: 147,
    david: 21,
    kiwi: 19,
    chelsy: 38,
  }),
);

const countTotalSalary = function (employees) {
  let totalSalary = 0;

  for (const salary of Object.values(employees)) {
    totalSalary += salary;
  }

  return totalSalary;
};

console.log('Завдання 4');
console.log(countTotalSalary({}));
console.log(
  countTotalSalary({
    mango: 100,
    poly: 150,
    alfred: 80,
  }),
);
console.log(
  countTotalSalary({
    kiwi: 200,
    lux: 50,
    chelsy: 150,
  }),
);

const getAllPropValues = function (arr, prop) {
  const values = [];

  for (const item of arr) {
    if (Object.hasOwn(item, prop)) {
      values.push(item[prop]);
    }
  }

  return values;
};

const products = [
  { name: 'Радар', price: 1300, quantity: 4 },
  { name: 'Сканер', price: 2700, quantity: 3 },
  { name: 'Дроїд', price: 400, quantity: 7 },
  { name: 'Захоплення', price: 1200, quantity: 2 },
];

console.log('Завдання 5');
console.log(getAllPropValues(products, 'name'));
console.log(getAllPropValues(products, 'quantity'));
console.log(getAllPropValues(products, 'category'));

const calculateTotalPrice = function (allProducts, productName) {
  for (const product of allProducts) {
    if (product.name === productName) {
      return product.price * product.quantity;
    }
  }

  return 0;
};

console.log('Завдання 6');
console.log(calculateTotalPrice(products, 'Радар'));
console.log(calculateTotalPrice(products, 'Дроїд'));

const Transaction = {
  DEPOSIT: 'deposit',
  WITHDRAW: 'withdraw',
};

const account = {
  balance: 0,
  transactions: [],
  nextId: 1,

  createTransaction(amount, type) {
    return {
      id: this.nextId++,
      type,
      amount,
    };
  },

  deposit(amount) {
    if (amount <= 0) {
      console.log('Сума поповнення має бути більшою за 0');
      return;
    }

    this.balance += amount;
    const transaction = this.createTransaction(amount, Transaction.DEPOSIT);
    this.transactions.push(transaction);
  },

  withdraw(amount) {
    if (amount <= 0) {
      console.log('Сума зняття має бути більшою за 0');
      return;
    }

    if (amount > this.balance) {
      console.log('Зняття такої суми неможливе, недостатньо коштів на рахунку');
      return;
    }

    this.balance -= amount;
    const transaction = this.createTransaction(amount, Transaction.WITHDRAW);
    this.transactions.push(transaction);
  },

  getBalance() {
    return this.balance;
  },

  getTransactionDetails(id) {
    for (const transaction of this.transactions) {
      if (transaction.id === id) {
        return transaction;
      }
    }

    return null;
  },

  getTransactionTotal(type) {
    let total = 0;

    for (const transaction of this.transactions) {
      if (transaction.type === type) {
        total += transaction.amount;
      }
    }

    return total;
  },
};

console.log('Завдання 7');
account.deposit(1000);
account.deposit(500);
account.withdraw(300);
account.withdraw(2000);
console.log('Поточний баланс:', account.getBalance());
console.log('Деталі транзакції #2:', account.getTransactionDetails(2));
console.log('Всього поповнень:', account.getTransactionTotal(Transaction.DEPOSIT));
console.log('Всього зняттів:', account.getTransactionTotal(Transaction.WITHDRAW));

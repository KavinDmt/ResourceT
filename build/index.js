"use strict";
//Object.defineProperty(exports, "__esModule", { value: true });

console.log("Test");
const mockUserData = [
    {
        id: 1,
        name: "Ivan Petrov",
        phone: "89161111111",
        email: "test@mail.ru",
        address: "Moscow",
    },
    {
        id: 2,
        name: "Petr Ivanov",
        phone: "89162222222",
        email: "test2@mail.ru",
        address: "Kirov",
    },
    {
        id: 3,
        name: "Oleg Vidov",
        phone: "89163333333",
        email: "test3@mail.ru",
        address: "Minsk",
    },
    {
        id: 4,
        name: "Anna Diryd",
        phone: "89164444444",
        email: "test4@mail.ru",
        address: "Ekaterinburg",
    },
    {
        id: 5,
        name: "Viktoria",
        phone: "89165555555",
        email: "test5@mail.ru",
        address: "Kaluga",
    },
];
class Resource {
    data;
    constructor(data) {
        this.data = data;
    }
    get() {
        return this.data;
    }
    getOne(key, value) {
        return this.data.find((item) => item[key] === value);
    }
    add(newObj) {
        this.data.push(newObj);
        return this.data;
    }
    update(key, value, partialData) {
        const item = this.getOne(key, value);
        if (item) {
            Object.assign(item, partialData);
            return item;
        }
        return undefined;
    }
    delete(key, value) {
        const index = this.data.findIndex((item) => item[key] === value);
        if (index > -1) {
            const [removedItem] = this.data.splice(index, 1);
            return removedItem;
        }
        return undefined;
    }
}
class UserModel extends Resource {
    constructor(data) {
        super(data);
    }
}
const users = new UserModel([...mockUserData]);
console.log("users.get()", users.get());
console.log("users.add()", users.add({ id: 6, name: "Max", phone: "none", email: "test6@mail.ru", address: "Kiev" }));
console.log("users.getOne('id',4)", users.getOne("id", 4));
console.log("users.delete('id',4, { name: 'Sergey' })", users.update("id", 4, { name: 'Sergey' }));
class OrderModel extends Resource {
    constructor(data) {
        super(data);
    }
}
const orders = new OrderModel([
    { id: 1, price: 100 },
    { id: 2, price: 300 },
    { id: 3, price: 500 },
]);
console.log("orders.get()", orders.get());
console.log("orders.add()", orders.add({ id: 4, price: 700 }));
console.log("orders.getOne('id:3')", orders.getOne("id", 3));
console.log("orders.update('id', 3, { price: 500 })", orders.update("id", 3, { price: 500 }));
console.log("orders.delete('id:2')", orders.delete("id", 2));
//# sourceMappingURL=index.js.map
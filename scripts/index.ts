// @ts-nocheck
/**
 * Типизация для объекта данных
 * Определяем тип для пользователя, содержащий основные поля.
 */

type DataType= {
    id: number;
    name: string;
    phone: string;
    email: string;
    address: string;
};

/**
 * Массив с исходными данными (mock)
 * Используется для проверки методов абстрактного класса.
 */
console.log("Test");

const mockUserData: DataType[] = [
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

/**
 * Абстрактный класс Resource<T>
 * Работает с массивом объектов типа T, предоставляя базовые методы.
 */

abstract class Resource<T> {
   protected data: T[];

   constructor(data: T[]) {
    this.data = data;
   }
   /**
    * Получение полного массива объектов.
    */
   get(): T[] {
    return this.data;
   }

   /**
     * Получение одного объекта по ключу и значению.
     */

   getOne <K extends keyof T>(key: K, value: T[K]): T| undefined {
    return this.data.find((item)=>item[key] === value);
   }

    /**
     * Добавление нового объекта в массив.
     */
   add(newObj: T):T[] {
    this.data.push(newObj);
    return this.data;
   }

   /**
     * Обновление объекта по ключу и значению.
     */
   update <K extends keyof T>(key: K,value: T[K], partialData: Partial<T>): T| undefined {
    const item = this.getOne(key,value);
    if(item) {
        Object.assign(item, partialData);
        return item;
    }
    return undefined;
   }
   /**
     * Удаление объекта по ключу и значению.
     */

   delete <K extends keyof T>(key: K,value: T[K]):T| undefined {
    const index = this.data.findIndex((item)=>item[key] === value);
    if(index > -1) {
        const [removedItem] =this.data.splice(index,1);
        return removedItem;
    }
    return undefined;
   }  
}

/**
 * Модель UserModel для работы с массивом пользователей
 * Наследуется от абстрактного класса Resource<DataType>.
 */
class UserModel extends Resource<DataType> {
    constructor(data: DataType[]) {
        super(data);
    }
}

/**
 * Создание экземпляра UserModel
 * Инициализация с данными mockUserData.
 */

const users = new UserModel([...mockUserData]);
// Примеры работы с UserModel
console.log("users.get()",users.get());// Получение всех объектов
console.log("users.add()",users.add({id:6,name: "Max",phone:"none",email:"test6@mail.ru",address:"Kiev"}));// Добавление
console.log("users.getOne('id',4)",users.getOne("id",4));// Получение по id
console.log("users.delete('id',4, { name: 'Sergey' })",users.update("id",4, {name: 'Sergey'}));// Удаление

/**
 * Типизация для заказов
 */

interface OrderDataType {
    id: number;
    price: number;
}

/**
 * Модель OrderModel для работы с массивом заказов
 * Наследуется от абстрактного класса Resource<OrderDataType>.
 */

class OrderModel extends Resource <OrderDataType> {
    constructor(data: OrderDataType[]) {
        super(data);
    }
}

/**
 * Создание экземпляра OrderModel
 * Инициализация с данными заказов.
 */

const orders = new OrderModel([
    {id:1, price:100},
    {id:2, price:300},
    {id:3, price:500},
]);

// Примеры работы с OrderModel
console.log("orders.get()",orders.get());// Получение всех объектов
console.log("orders.add()",orders.add({id:4,price:700}));// Добавление
console.log("orders.getOne('id:3')",orders.getOne("id",3));// Получение по id
console.log("orders.update('id', 3, { price: 500 })",orders.update("id",3,{price:500}));// Удаление
console.log("orders.delete('id:2')",orders.delete("id",2));// Получение всех объектов

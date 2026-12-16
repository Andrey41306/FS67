const arr = [1,2,3,4];
const person ={
    "first Name": 'john',
    last_Name:  'Doe',
    age: 27,
    fullName(){
        return `${this,firtName} ${this, last_Name} `
    }
}

const person1 ={
    first_Name: 'bob',
    last_Name:  'smith',
    age: 30,
    fullName(){
        return `${this.first_Name} ${this.last_Name} `;
    }
}

console.log(person);
console.log(person1.fullName());

person.email = "jon@xxx.com";

function printField(object){
    console.log(Reflect.ownKeys(object));
    //console.log(object.)
}

// function printFieldNew(object){
//     console.log(Reflect.ownKeys(object));
// }

delete person[111]


printField(person);

function Person(first_name, last_Name, age){
    this.first_name = first_name;
    this.last_Name = last_Name;
    this.age = age;
     // this.sayHello = function(){ // у каждого своя копия 
    //     console.log('Hello');
    // }
}

Person.prototype.sayHello = function(){ // а так только одна копия у всех
    console.log('Hello');
}

const p1 = new Person('john', 'Doe', 30);
const p2 = new Person('john2', 'Doe2', 302);
console.log(p1);
p1.sayHello();

Person.prototype.email = 'asd@ss.com' // добавление поля всем 
p1.email = 'qwer@rr.com';
console.log(p1.email);
console.log(p2.email);

console.log(Object.hasOwn(p2,'email')); //нихуя не понял что это (свойства обьекта или наследие)

console.log("sayHello" in p2);


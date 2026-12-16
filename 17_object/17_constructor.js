//сам конструктор
function Person(first_name,last_name,age){
	this.first_name = first_name; //поле
	this.last_name = last_name;
	this.age =age;
	// this.sayHello = function (){        //метод
	// 	console.log(`Hello ${this.first_name}`);
	// }

}

//создание метода обьекта через прототип. 
// Так Функция не будет повторяться в каждом экземпляре
Person.prototype.sayHello = function(){
    console.log(`Hello ${this.first_name}`);
}  

//создание обьекта при помощи конструктора
const p1 = new Person('John','Down',25);



console.log(p1);
p1.sayHello(); //использование метода

Person.prototype.email = '';
p1.email='aaa@xx';
console.log(p1.email);
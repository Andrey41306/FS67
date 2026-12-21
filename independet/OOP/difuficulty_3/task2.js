// Задание 2. Наследование: животные
// Создайте класс Animal с полем name и методом speak(), 
// который выводит "<имя> издаёт звук". 
// Создайте класс Dog, наследующий Animal, и 
// переопределите speak() так, чтобы выводилось "<имя> гавкает". 
// Создайте по одному объекту каждого класса и вызовите у них speak().

class Animal{
    constructor (name){
        this.name = name;
    }

	speak(){
	    return this.name + ': ';
	}
}

class Dog extends Animal{
	speak(){
	    return(`${super.speak()} Гав`);
	}
}

const rex = new Dog('rex');
console.log(rex.speak());
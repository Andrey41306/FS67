//служебные настройки
let person ={
    firstname: 'John',
    lastName:'Doe'
}
/*дескрипторы:
value
writable
enumerable
configurable
*/
console.log(Object.getOwnPropertyDescriptor(person, 'firstName'));
// Object.defineProperty(person,'age');

person.age=5;

// Настройки события *
// Создайте объект мероприятия с названием, местом и количеством мест. Добавьте свойство internalCode через Object.defineProperty().
// Настройте его так, чтобы код:
//     • можно было прочитать напрямую;
//     • не показывался в Object.keys() и for...in;
//     • нельзя было изменить или удалить.
// Выведите дескриптор свойства через Object.getOwnPropertyDescriptor() и проверьте заданные настройки. Для безопасной проверки изменения и удаления используйте Reflect.set() и Reflect.deleteProperty() — они возвращают результат операции.
// Создайте ещё три небольших объекта и примените к ним по одному методу: Object.preventExtensions(), Object.seal() и Object.freeze(). Выведите через соответствующие проверки, чем отличаются результаты.
// Темы: Object.defineProperty(), дескрипторы, перечисление свойств и ограничения объекта.

const kino = {
    name: 'Cinema',
    hall: 'Big',
    seats: 50,
    // не совсем понятно как понимать "можно было прочитать напрямую", сделаем так:
    get code(){ 
        return this.internalCode;
    }
    //------------------------------------------------------------------------------

}

kino ['internalCode'] = '123'; 
console.log(kino);
Object.defineProperty(kino,'internalCode',{
    enumerable: false,
    configurable: false

})

console.log(kino.code)// и так читается напрямую
console.log(kino.internalCode) // и так




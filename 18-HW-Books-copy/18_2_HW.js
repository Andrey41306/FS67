// Задание 2. Класс Library
// Библиотека должна хранить книги в массиве books. Дополнительно создайте Map с именем booksById,
// где ключ — ID книги, а значение — объект Book.
// Добавьте методы:
//     • addBook(book) — добавляет книгу. Принимает только корректный объект Book. Если такая книга
//     уже есть в библиотеке, возвращает false. При успешном добавлении сохраняет книгу и в массив, и
//     в Map, затем возвращает true.
//     • findBookById(id) — находит книгу по ID через Map. Возвращает объект книги или null,
//     если книги нет.
//     • removeBook(id) — удаляет книгу с указанным ID и из массива, и из Map. Возвращает true,
//     если книга найдена и удалена, иначе — false.
//     • getAllBooks() — возвращает копию массива книг, чтобы внешний код не мог добавлять или
//     удалять книги напрямую в массиве библиотеки.
//     • getBooksByAuthor(author) — возвращает массив книг указанного автора. Для проверки используйте
//     метод isWrittenBy() класса Book.
//     • getUniqueAuthors() — возвращает отсортированный список авторов без повторов. Для сбора имён
//     используйте Set.
// В этой задаче Map служит для поиска и проверки ID: используйте методы has(), set(), get() и delete().
// Set нужен, чтобы собрать авторов без повторов: используйте add().
import { Book } from "./18_1_HW.js";

class Library {
  books = [];
  booksById = new Map();

  addBook(book) {
    console.log(Book.isValidId(book));
    console.log('bok:', book);
    if (Book.isValidId(this)) {
      this.books.push(book);
      return true;
    } else {
      console.log(`обьект {book} конкректно не корректный`);
      return false;
    }
  }
}

const b1 = new Book("12-3456", "BookName", "Автор", 1990, 120);
const b2 = new Book("000-000-987", "Capital", "Karl Marx", 1867, 1234);

console.log(b1.getInfo());
console.log(b2.getInfo());
console.log(b1.isWritenBy("Karl Marx"));Book.isValidId(book)
console.log(b2.isWritenBy("Karl Marx"));
console.log(b1.isValid());
console.log("--------------------------------------------------------");

const lib = new Library();
lib.addBook('b1');
lib.addBook(b2);
console.log(lib);
console.log("--------------------------------------------------------");

// Создайте два класса: Book и Library. В задании нужно использовать массив, Set и Map.
// -------------------Задание 1. Класс Book
// Создайте класс Book, который описывает одну книгу. У книги должны быть поля:
//     • id — идентификатор;
//     • title — название;
//     • author — автор;
//     • year — год издания;
//     • pages — количество страниц.
// Добавьте методы:
//     • isValid() — проверяет, что ID и год являются положительными целыми числами, число страниц
//     положительное, а название и автор — непустые строки;
//     • getInfo() — возвращает строку с информацией о книге;
//     • isWrittenBy(author) — проверяет, написана ли книга указанным автором.
//     Пробелы по краям имени автора можно игнорировать, регистр букв при сравнении не учитывать.
// Методы класса Book должны работать с данными одной книги. Управление коллекциями книг будет
// обязанностью класса Library.

export class Book {
  #id; //приватное поле
  #title;
  #author;
  #year;
  #pages;

  constructor(id, title, author, year, pages) {
    this.id = id; // не ипользовать #, иначе не будет вызова сетера и проверки
    this.title = title;
    this.author = author;
    this.year = year;
    this.pages = pages;
  }

  static isValidId(id) {
    //static принадлежит только классу. Вызывать через Book.isValidId
    return /^[0-9-]+$/.test(id); //только цифры и знак минус, один или более символ
  }

  static isValidStr = function (title) {
    return typeof title === "string" && title.trim().length > 0;
  };

  static isValidYear = function (year) {
    return /^\d{4}$/.test(year); //только 4 цифры
  };

  static isValidPages = function (pages) {
    return /^\d+$/.test(pages); // только цифры одна или более
  };

  get id() {
    return this.#id;
  }
  set id(id) {
    Book.isValidId(id) ? (this.#id = id) : console.log("Неверный id");
  }
  get title() {
    return this.#title;
  }
  set title(str) {
    Book.isValidStr(str)
      ? (this.#title = str)
      : console.log("Невернно указано название");
  }
  get author() {
    return this.#author;
  }
  set author(str) {
    Book.isValidStr(str) ? (this.#author = str) : "Неверно указан автор";
  }

  get year() {
    return this.#year;
  }
  set year(year) {
    Book.isValidYear(year)
      ? (this.#year = year)
      : console.log("Неверно указан год");
  }

  get pages() {
    return this.#pages;
  }
  set pages(pages) {
    Book.isValidPages(pages)
      ? (this.#pages = pages)
      : console.log("Неверно указано количество страниц");
  }
  getInfo() {
    return `ID: ${this.#id}, Название: ${this.title}, Автор: ${this.author}, Год: ${this.year}, Cтраниц: ${this.pages}`;
  }

  isValid() {
    return (
      Book.isValidId(this.id) &&
      Book.isValidStr(this.title) &&
      Book.isValidStr(this.author) &&
      Book.isValidYear(this.year) &&
      Book.isValidPages(this.pages)
    );
  }

  isWritenBy(author) {
    return author.trim().toLowerCase() === this.author.trim().toLowerCase();
  }
}


// const b1 = new Book("12-3456", "BookName", "Автор", 1990, 120);
// const b2 = new Book("000-000-987", "Capital", "Karl Marx", 1867, 1234);

// console.log('--------------from file 18_1_HW.js----------------------')
// console.log(b1.getInfo());
// console.log(b2.getInfo());
// console.log(b1.isWritenBy("Karl Marx"));
// console.log(b2.isWritenBy("Karl Marx"));
// console.log(b1.isValid());
// console.log('--------------------------------------------------------')
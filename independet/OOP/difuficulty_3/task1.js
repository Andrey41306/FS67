// Задание 1. Класс «Прямоугольник»
// Создайте класс Rectangle с полями width и height.
// Добавьте методы getArea() (площадь) и getPerimeter() (периметр).
// Создайте объект с размерами 5 и 8 и выведите в консоль площадь и периметр.

class Rectangle {
  #width;
  #height;
  constructor(width, height) {
    this.#width = width;
    this.#height = height;
  }
  get width() {
    return this.#width;
  }

  set width(width) {
    this.#width = width;
  }

  get height() {
    return this.#height;
  }
  set height(height) {
    this.#height = height;
  }

    getArea(){
    return this.width * this.height ;
  }
  getPerimeter(){
    return this.width*2 + this.height*2;
  }
}


const sq1 = new Rectangle (5,8);
console.log(sq1.getArea())
console.log(sq1.getPerimeter())

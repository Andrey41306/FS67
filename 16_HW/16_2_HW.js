// очередь задач
// Дан массив:
const tasks = ["email", "report", "backup"];
// Написать функцию, которая работает с копией массива: добавляет задачу в начало и в конец,
// затем удаляет первую и последнюю задачи.
// Вернуть оставшийся массив и обе удалённые задачи.
// Проверить, что исходный массив не изменился,
// а методы возвращают ожидаемые значения.

const copyTasksForCheck = [...tasks]; // содержит примитивы, допустима поверхностная копия

const task1 = "двигать_бизнес";
const task2 = "курить_бамбук";

const res = processTasks(tasks, task1, task2);
console.log("Array: ", res[0], 
    "\nFirst deleted task: ", res[1],
    "\nLast deleted task: ", res[2],
    "\nCheck arr's & tasks:",
  (copyTasksForCheck.length === tasks.length &&
    copyTasksForCheck.every((item, i) => item === tasks[i]) && 
    task1 === res[1] &&
    task2 === res[2]) ? "Сабаба": "Ахтунг!",
);

function processTasks(arr, taskNew1, taskMew2) {
  const copyArr = [...arr];
  copyArr.unshift(taskNew1);
  copyArr.push(taskMew2);
  const firstTask = copyArr.shift();
  const lastTask = copyArr.pop();
  return [copyArr, firstTask, lastTask];
}

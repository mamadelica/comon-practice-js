// TODO 1: Перепиши функцію на стрілочну:
// function greet(name) {
//   return `Hello, ${name}!`;
// }

const greet = name => {
  return `Hello, ${name}`;
};

// TODO 2: Створи стрілочну функцію, яка обчислює квадрат числа.
const sqrt = n => n * n;

// TODO 3: Створи стрілочну функцію, яка перевіряє, чи число парне.
const isEven = n => n % 2 === 0;
console.log(isEven(9));

// TODO 4: Створи стрілочну функцію, яка приймає два числа і повертає їхню суму.
const sum = (a, b) => a + b;
console.log(sum(2, 4));

// TODO 5: Створи масив чисел і за допомогою .map() та стрілочної функції створи новий масив квадратів.
const arr = [1, 2, 3, 4, 5];

const toSqrt = arr => {
  return arr.map(item => {
    return item * item;
  });
};
console.log(toSqrt(arr));

// TODO 6: Створи стрілочну функцію sayHi, яка виводить "Привіт!" і передай її як аргумент у функцію execute.
const sayHi = text => console.log(text);

function execute(sayHi) {
  sayHi('Hello');
}
execute(sayHi);

// TODO 7: Створи стрілочну функцію double, яка подвоює число, і передай її у .map() для масиву [1, 2, 3, 4].
const double = n => n * 2;

console.log([1, 2, 3, 4].map(item => double(item)));

// TODO 8: Створи функцію runTwice, яка приймає функцію і викликає її двічі. Передай стрілочну функцію, яка виводить "Бум!".

function runTwice(bum = () => console.log('BOOM')) {
  bum();
  bum();
}
runTwice();

// TODO 9: Створи стрілочну функцію, яка повертає випадкове число від 0 до 10, і передай її у функцію getResult(callback).
const random1 = () => Math.floor(Math.random() * 10);

function getResult(random1) {
  return random1();
}
console.log(getResult(random1));

// TODO 10: Створи масив функцій (стрілочних), кожна з яких повертає своє число: [() => 1, () => 2, () => 3]. Використай .map() для виклику кожної.
const funcArr = [() => 1, () => 2, () => 3];
console.log(funcArr.map(item => item()));

// TODO 11 : Створи стрілочну функцію getGreeting, яка повертає рядок "Доброго дня!". Виклич її і збережи результат у змінну.
const getGreeting = () => 'SALAM';
const salamRes = getGreeting();
console.log(salamRes);

// TODO 12 : Створи стрілочну функцію getMax, яка приймає два числа і повертає більше з них. Виклич її з аргументами.
const getMax = (a, b) => {
  return Math.max(a, b);
};
console.log(getMax(1, 3));

// TODO 13 : Створи стрілочну функцію getLength, яка приймає рядок і повертає його довжину. Виклич її з рядком.
const getLength = string => string.length;
console.log(getLength('bombastic'));

// TODO 14 : Створи стрілочну функцію isAdult, яка приймає вік і повертає true, якщо вік ≥ 18. Виклич її з різними значеннями.
const isAdult = age => age >= 18;
console.log(isAdult(5));
console.log(isAdult(18));
console.log(isAdult(29));

// TODO 15 : Створи стрілочну функцію getArea, яка приймає ширину і висоту прямокутника і повертає площу. Виклич її.
const getArea = (width, height) => {
  return width * height;
};
console.log(getArea(2, 4));

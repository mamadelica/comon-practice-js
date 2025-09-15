// TODO 1: Оголошення змінних
// Оголошуй змінні: let name = "Твоє ім'я";, const year = 2025;, var isActive = true;. Виведи їх у консоль. Зміни значення name на "Анна" і спробуй змінити year (що станеться?).

// let name = 'Anastasia';
// const year = 2025;
// var isActive = true;
// console.log(name);
// console.log(year);
// console.log(isActive);
// name = 'Anna';
// console.log(name);
// year = 2026; //* const не можна змінювати
// console.log(year);

// ? Як працює var?

// TODO 2: Перевірка типу
// Напиши функцію getType(value), яка повертає тип переданого значення за допомогою typeof. Виклич її для "привіт", 42, true, null.
function getType(value) {
  return typeof value;
}
console.log(getType('hello'));
console.log(getType(42));
console.log(getType(true));
console.log(getType(null));

// TODO 3: Перевірка рядка
// Напиши функцію isString(value), яка повертає true, якщо значення є рядком, і false в іншому випадку. Тести: isString("hello"), isString(123), isString("").
function isString(value) {
  return typeof value === 'string';
}
console.log(isString('hello'));
console.log(isString(123));
console.log(isString(''));

// TODO 4: Перетворення на верхній регістр
// Напиши функцію toUpper(str), яка повертає рядок у верхньому регістрі. Якщо аргумент не рядок, поверни "Помилка: не рядок". Тести: toUpper("привіт"), toUpper(123).
function toUpper(str) {
  if (typeof str !== 'string') {
    return 'Error: not a string';
  }
  return str.toUpperCase();
}
console.log(toUpper('hello'));
console.log(toUpper(123));

// TODO 5: Довжина рядка
// Напиши функцію getLength(str), яка повертає довжину рядка. Якщо не рядок, поверни 0. Тести: getLength("JavaScript"), getLength(""), getLength(42).

// function getLength(str) {
//   if (typeof str !== 'string') {
//     return 0;
//   }
//   return str.length;
// }
// console.log(getLength('JavaScript'));
// console.log(getLength(''));
// console.log(getLength(42));

// TODO 6: Вирізання підрядка
// Напиши функцію sliceString(str, start, end), яка повертає підрядок від start до end. Якщо str не рядок, поверни "Помилка: не рядок". Тести: sliceString("Hello, world!", 0, 5), sliceString(123, 0, 5).
function sliceString(str, start, end) {
  if (typeof str !== 'string') {
    return 'Error: not a string';
  }
  return str.slice(start, end);
}
console.log(sliceString('Hello, world', 0, 5));
console.log(sliceString(123, 0, 5));

// ? Як працює slice?

// TODO 7: Перевірка вмісту
// Напиши функцію hasWord(str, word), яка повертає true, якщо str містить word (використай includes). Якщо str не рядок, поверни false. Тести: hasWord("I love JavaScript", "Java"), hasWord("Hello", "hi"), hasWord(123, "test").

function hasWord(str, word) {
  if (typeof str !== 'string') {
    return false;
  }
  return str.includes(word);
}
console.log(hasWord('I love JavaScript', 'Java'));
console.log(hasWord('Hello', 'hi'));
console.log(hasWord(123, 'test'));

// TODO 8: Перевірка на крапку
// Напиши функцію endsWithDot(str), яка повертає true, якщо рядок закінчується крапкою, і false в іншому випадку. Якщо не рядок, поверни false. Тести: endsWithDot("Hello."), endsWithDot("Hello"), endsWithDot(123).
function endsWithDot(str) {
  if (typeof str !== 'string') {
    return false;
  }
  return str.endsWith('.');
}
console.log(endsWithDot('Hello.'));
console.log(endsWithDot('Hello'));
console.log(endsWithDot(123));

// TODO 9: Форматування імені
// Напиши функцію formatName(name), яка робить першу літеру великою, а решту — малими. Якщо не рядок, поверни "Помилка: не рядок". Тести: formatName("оЛя"), formatName("ІВАН"), formatName(123).
function formatName(name) {
  if (typeof name !== 'string') {
    return 'Error: not a string';
  }
  return name.slice(0, 1).toUpperCase() + name.slice(1).toLowerCase();
}
console.log(formatName('оЛя'));
console.log(formatName('ІВАН'));
console.log(formatName(123));

// TODO 10: Комбінована задача
// Напиши функцію describeUser(name, role), яка:
// Перевіряє, чи name є рядком і чи його довжина > 3.
// Якщо ні, повертає "Некоректне ім’я".
// Якщо так, повертає: "[name] є [role]." у верхньому регістрі, якщо role — "admin", або у звичайному вигляді інакше.
// Тести: describeUser("Оля", "admin"), describeUser("Ів", "user"), describeUser(123, "admin").
function describeUser(name, role) {
  if (typeof name !== 'string' || name.length <= 3) {
    return 'Incorrect name';
  }
  if (role === 'admin') {
    return `${name.toUpperCase()} is ${role.toUpperCase()}`;
  }
  return `${name.toUpperCase()} is ${role}`;
}

console.log(describeUser('Оля', 'admin'));
console.log(describeUser('Ів', 'user'));
console.log(describeUser(123, 'admin'));

// TODO 11: Порівняння чисел
// Напиши функцію isEqual(a, b), яка повертає "Equal", якщо a === b, інакше "Not equal". Тести: isEqual(5, 5), isEqual(5, 6).
function isEqual(a, b) {
  return a === b ? 'Equal' : 'Not equal';
}
console.log(isEqual(5, 5));
console.log(isEqual(5, 6));

// TODO 12:
// Напиши функцію compareSizes(a, b), яка повертає "a is smaller", якщо a < b, "a is larger", якщо a > b, або "Equal", якщо a === b. Тести: compareSizes(10, 15), compareSizes(20, 10), compareSizes(10, 10).
function compareSizes(a, b) {
  if (a === b) {
    return 'Equal';
  }
  return a < b ? `${a} is smaler` : `${a} is larger`;
}
console.log(compareSizes(10, 15));
console.log(compareSizes(20, 10));
console.log(compareSizes(10, 10));

// TODO 13:
// Напиши функцію compareWithZero(a, b), яка порівнює a і b з 0 і повертає "Both positive", якщо a > 0 && b > 0, "One negative", якщо a < 0 || b < 0, або "Mixed", якщо інше. Тести: compareWithZero(5, 10), compareWithZero(-3, 4), compareWithZero(0, 0).
function compareWithZero(a, b) {
  if (a > 0 && b > 0) {
    return 'Both positive';
  } else if (a < 0 || b < 0) {
    return 'One negative';
  } else {
    return 'Mixed';
  }
}
console.log(compareWithZero(5, 10));
console.log(compareWithZero(-3, 4));
console.log(compareWithZero(0, 0));

// TODO 14: Перевірка на нуль
// Напиши функцію isZero(num), яка повертає "Zero", якщо num === 0, інакше "Not zero". Тести: isZero(0), isZero(5).
function isZero(num) {
  return num === 0 ? 'Zero' : 'Not zero';
}
console.log(isZero(0));
console.log(isZero(5));

// // const isZero = num => (num === 0 ? 'Zero' : 'Not zero');

// TODO 15:
// Напиши функцію checkSign(num), яка повертає "Positive", якщо num > 0, "Negative", якщо num < 0, або "Zero", якщо num === 0. Тести: checkSign(8), checkSign(-2), checkSign(0).
function checkSign(num) {
  if (num === 0) {
    return 'Zero';
  } else if (num > 0) {
    return 'Positive';
  } else {
    return 'Negative';
  }
}
console.log(checkSign(8));
console.log(checkSign(-2));
console.log(checkSign(0));

// TODO 16:
// Напиши функцію checkSignWithType(num), яка перевіряє, чи num є числом, і повертає "Positive number", якщо num > 0, "Negative number", якщо num < 0, "Zero", якщо num === 0, або "Not a number", якщо не число. Тести: checkSignWithType(5), checkSignWithType(-3), checkSignWithType("a").
function checkSignWithType(num) {
  if (typeof num !== 'number') {
    return 'Not a number';
  }
  if (num > 0) {
    return 'Positive number';
  } else if (num < 0) {
    return 'Negative number';
  } else {
    return 'Zero';
  }
}
console.log(checkSignWithType(5));
console.log(checkSignWithType(-3));
console.log(checkSignWithType('a'));

// TODO 17: Перевірка діапазону
// Напиши функцію isOverTen(num), яка повертає true, якщо num > 10, інакше false. Тести: isOverTen(15), isOverTen(5).
function isOverTen(num) {
  return num > 10;
}
console.log(isOverTen(15));
console.log(isOverTen(5));

// TODO 18:
// Напиши функцію isInRange(num), яка повертає true, якщо num >= 10 && num <= 20, інакше false. Тести: isInRange(15), isInRange(25), isInRange(10).
function isInRange(num) {
  return num >= 10 && num <= 20;
}
console.log(isInRange(15));
console.log(isInRange(25));
console.log(isInRange(10));

// TODO 19:
// Напиши функцію isInEvenRange(num), яка повертає true, якщо num >= 10 && num <= 20 && num % 2 === 0, інакше false. Тести: isInEvenRange(12), isInEvenRange(15), isInEvenRange(22).
function isInEvenRange(num) {
  return num >= 10 && num <= 20 && num % 2 === 0;
}
console.log(isInEvenRange(12));
console.log(isInEvenRange(15));
console.log(isInEvenRange(22));

// TODO 20: Перевірка вихідного дня
// Напиши функцію isSaturday(day), яка повертає true, якщо day === "Saturday", інакше false. Тести: isSaturday("Saturday"), isSaturday("Monday").
function isSaturday(day) {
  return day === 'Saturday';
}
console.log(isSaturday('Saturday'));
console.log(isSaturday('Monday'));

// TODO 21:
// Напиши функцію isWeekend(day), яка повертає true, якщо day === "Saturday" || day === "Sunday", інакше false. Тести: isWeekend("Saturday"), isWeekend("Monday"), isWeekend("Sunday").
function isWeekend(day) {
  return day === 'Saturday' || day === 'Sunday';
}
console.log(isWeekend('Saturday'), isWeekend('Monday'), isWeekend('Sunday'));

// TODO 22:
// Напиши функцію isWeekendOrHoliday(day), яка повертає true, якщо day === "Saturday" || day === "Sunday" || day === "Holiday", інакше false. Тести: isWeekendOrHoliday("Holiday"), isWeekendOrHoliday("Tuesday"), isWeekendOrHoliday("Sunday").
function isWeekendOrHoliday(day) {
  return day === 'Saturday' || day === 'Sunday' || day === 'Holiday';
}
console.log(
  isWeekendOrHoliday('Holiday'),
  isWeekendOrHoliday('Tuesday'),
  isWeekendOrHoliday('Sunday')
);

// TODO 23: Тернарний оператор
// Напиши функцію isPositive(num), яка за допомогою тернарного оператора повертає "Yes", якщо num > 0, інакше "No". Тести: isPositive(5), isPositive(-3).
function isPositive(num) {
  return num > 0 ? 'Yes' : 'No';
}
console.log(isPositive(5), isPositive(-3));

// TODO 24:
// Напиши функцію getStatus(age), яка за допомогою тернарного оператора повертає "Adult", якщо age >= 18, інакше "Minor". Тести: getStatus(20), getStatus(15).
function getStatus(age) {
  return age >= 18 ? 'Adult' : 'Minor';
}
console.log(getStatus(20), getStatus(15));

// TODO 25:
// Напиши функцію getAgeGroup(age), яка за допомогою вкладеного тернарного оператора повертає "Child", якщо age < 13, "Teen", якщо 13 <= age < 20, або "Adult", якщо age >= 20. Тести: getAgeGroup(10), getAgeGroup(15), getAgeGroup(25).
function getAgeGroup(age) {
  return age >= 20 ? 'Adult' : age >= 13 ? 'Teen' : 'Child';
}
console.log(getAgeGroup(10), getAgeGroup(15), getAgeGroup(25));

// TODO 26: Виведення чисел
// Напиши функцію printOneToFive(), яка за допомогою циклу for виводить числа від 1 до 5 з повідомленням "Number: X". Тести: printOneToFive().
function printOneToFive() {
  for (let i = 1; i <= 5; i++) {
    console.log(`Number: ${i}`);
  }
}
// ? console.log(printOneToFive());

// TODO 27:
// Напиши функцію printNumbers(n), яка за допомогою циклу for виводить числа від 1 до n з повідомленням "Number: X". Тести: printNumbers(5), printNumbers(3).
function printNumbers(n) {
  for (let i = 1; i <= n; i++) {
    console.log(`Number: ${i}`);
  }
}
// ? console.log(printNumbers(5), printNumbers(3));

// TODO 28:
// Напиши функцію printEvenNumbers(n), яка за допомогою циклу for виводить тільки парні числа від 1 до n з повідомленням "Even number: X".Тести: printEvenNumbers(10), printEvenNumbers(5).
function printEvenNumbers(n) {
  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) {
      console.log(`Even number: ${i}`);
    }
  }
}
// ? console.log(printEvenNumbers(10), printEvenNumbers(5));

// TODO 29: Сума чисел
// Напиши функцію sumToFive(), яка за допомогою циклу while обчислює і повертає суму чисел від 1 до 5. Тести: sumToFive() (повертає 15).
function sumToFive() {
  let i = 1;
  let total = 0;
  while (i <= 5) {
    total += i;
    i++;
  }
  return total;
}
console.log(sumToFive()); //* 15

// TODO 30:
// Напиши функцію sumToN(n), яка за допомогою циклу while обчислює і повертає суму чисел від 1 до n. Якщо n <= 0, поверни "Invalid input". Тести: sumToN(3), sumToN(0).
function sumToN(n) {
  if (n <= 0) {
    return 'Invalid input';
  }
  let i = 1;
  let total = 0;
  while (i <= n) {
    total += i;
    i++;
  }
  return total;
}
console.log(sumToN(3), sumToN(0));

// TODO 31:
// Напиши функцію sumEvenToN(n), яка за допомогою циклу while обчислює і повертає суму тільки парних чисел від 1 до n. Якщо n <= 0, поверни "Invalid input". Тести: sumEvenToN(10), sumEvenToN(-1).
function sumEvenToN(n) {
  let i = 1;
  let total = 0;
  while (i <= n) {
    if (i % 2 === 0) {
      total += i;
    }
    i++;
  }
  return total;
}
console.log(sumEvenToN(10), sumEvenToN(-1));

// TODO 32: Підрахунок парних чисел
// Напиши функцію countToTen(), яка за допомогою циклу for підраховує і повертає кількість чисел від 1 до 10. Тести: countToTen() (повертає 10).
function countToTen() {
  let quantity = 0;
  for (let i = 1; i <= 10; i++) {
    quantity++;
  }
  return quantity;
}
console.log(countToTen()); // повертає 10

// TODO 33:
// Напиши функцію countEvens(n), яка за допомогою циклу for підраховує і повертає кількість парних чисел від 1 до n. Тести: countEvens(10), countEvens(1).
function countEvens(n) {
  let quantity = 0;
  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) {
      quantity++;
    }
  }
  return quantity;
}
console.log(countEvens(10), countEvens(1));

// TODO 34:
// Напиши функцію countMultiples(n, m), яка за допомогою циклу for підраховує і повертає кількість чисел від 1 до n, кратних m. Якщо m <= 0, поверни "Invalid multiplier". Тести: countMultiples(10, 3), countMultiples(10, 0).
function countMultiples(n, m) {
  let quantity = 0;
  for (let i = 1; i <= n; i++) {
    if (i % m === 0) {
      quantity++;
    }
  }
  return quantity;
}
console.log(countMultiples(10, 3), countMultiples(10, 0));

// TODO 35: Степінь числа
// Напиши функцію getPowerTwo(exp), яка за допомогою циклу do-while обчислює і повертає 2 у степені exp. Тести: getPowerTwo(3) (повертає 8).
function getPowerTwo(exp) {
  do {
    return 2 ** exp;
  } while (false);
}
console.log(getPowerTwo(3)); // повертає 8

// TODO 36:
// Напиши функцію getPower(base, exp), яка за допомогою циклу do-while обчислює і повертає base у степені exp. Якщо exp < 0, поверни "Invalid exponent". Тести: getPower(2, 3), getPower(2, -1).
function getPower(base, exp) {
  if (exp < 0) {
    return 'Invalid exponent';
  }
  do {
    return base ** exp;
  } while (false);
}
console.log(getPower(2, 3), getPower(2, -1));

// TODO 37:
// Напиши функцію getPowerWithCheck(base, exp), яка за допомогою циклу do-while обчислює base у степені exp, але якщо base === 0 && exp === 0, поверни "Undefined", якщо exp < 0, поверни "Invalid exponent". Тести: getPowerWithCheck(0, 0), getPowerWithCheck(3, 2).

// function getPowerWithCheck(base, exp) {
//   if (base === 0 && exp === 0) {
//     return 'Undefined';
//   } else if (exp < 0) {
//     return 'Invalid exponent';
//   }
//   do {
//     return base ** exp;
//   } while (false);
// }

function getPowerWithCheck(base, exp) {
  return base === 0 && exp === 0
    ? 'Undefined'
    : exp < 0
    ? 'Invalid exponent'
    : base ** exp;
}
console.log(getPowerWithCheck(0, 0), getPowerWithCheck(3, 2));

// TODO 38: Перевірка голосних
// Напиши функцію hasA(str), яка за допомогою циклу for...of перевіряє, чи містить рядок літеру 'a'. Повертає true або false. Тести: hasA("apple"), hasA("why").
function hasA(str) {
  for (const element of str) {
    return element === 'a';
  }
}
console.log(hasA('apple'), hasA('why'));

// TODO 39:
// Напиши функцію hasVowel(str), яка за допомогою циклу for...of перевіряє, чи містить рядок голосні ('a', 'e', 'i', 'o', 'u'). Повертає true або false. Якщо str не рядок, поверни "Not a string". Тести: hasVowel("hello"), hasVowel(123).
function hasVowel(str) {
  if (typeof str !== 'string') {
    return false;
  }
  for (const element of str) {
    switch (element) {
      case 'a':
      case 'e':
      case 'i':
      case 'o':
      case 'u':
        return true;

      default:
        break;
    }
  }
  return false;
}
console.log(hasVowel('hello'), hasVowel(123));

// TODO 40:
// Напиши функцію countVowels(str), яка за допомогою циклу for...of підраховує кількість голосних ('a', 'e', 'i', 'o', 'u') у рядку і повертає число. Якщо str не рядок, поверни "Not a string". Тести: countVowels("hello") (повертає 2), countVowels("why") (повертає 0).
function countVowels(str) {
  if (typeof str !== 'string') {
    return 'Not a string';
  }
  let quantity = 0;
  for (const element of str) {
    switch (element) {
      case 'a':
      case 'e':
      case 'i':
      case 'o':
      case 'u':
        quantity++;

      default:
        break;
    }
  }
  return quantity;
}
console.log(countVowels('hello'), countVowels('why')); // 2, 0

// TODO 41: Створення масиву
// Напиши функцію createSimpleArray(), яка створює і повертає масив з двома елементами [1, 2]. Тести: createSimpleArray().
function createSimpleArray() {
  const array = [1, 2];
  return array;
}
console.log(createSimpleArray());

// TODO 42:
// Напиши функцію createArray(a, b, c), яка створює і повертає масив з трьох переданих елементів. Тести: createArray(1, 2, 3), createArray("a", "b", "c").
function createArray(a, b, c) {
  const array = [a, b, c];
  return array;
}
console.log(createArray(1, 2, 3), createArray('a', 'b', 'c'));

// TODO 43:
// Напиши функцію createCheckedArray(a, b, c), яка створює масив з a, b, c, але якщо будь-який елемент не число, поверни "Invalid elements". Тести: createCheckedArray(1, 2, 3), createCheckedArray(1, "a", 3).
function createCheckedArray() {
  const array = [...arguments];
  for (const element of array) {
    if (typeof element !== 'number') {
      return 'Invalid elements';
    }
  }
  return array;
}
console.log(createCheckedArray(1, 2, 3), createCheckedArray(1, 'a', 3));

// TODO 44: Перший елемент і довжина
// Напиши функцію getLength(arr), яка повертає довжину масиву. Якщо масив порожній, поверни 0. Тести: getLength([1, 2]), getLength([]).
function getLength(arr) {
  return arr.length;
}
console.log(getLength([1, 2]), getLength([]));

// TODO 45:
// Напиши функцію getArrayInfo(arr), яка повертає об’єкт { first: arr[0], length: arr.length }. Якщо масив порожній, поверни { first: null, length: 0 }. Тести: getArrayInfo([4, 5, 6]), getArrayInfo([]).
function getArrayInfo(arr) {
  if (arr.length === 0) {
    return {
      first: null,
      length: 0,
    };
  }
  return {
    first: arr[0],
    length: arr.length,
  };
}
console.log(getArrayInfo([4, 5, 6]), getArrayInfo([]));

// TODO 46:
// Напиши функцію getArrayInfoWithCheck(arr), яка повертає об’єкт { first: arr[0], last: arr[arr.length - 1], length: arr.length }. Якщо масив порожній, поверни "Empty array". Тести: getArrayInfoWithCheck([1, 2, 3]), getArrayInfoWithCheck([]).
function getArrayInfoWithCheck(arr) {
  if (arr.length === 0) {
    return 'Empty array';
  }
  return {
    first: arr[0],
    last: arr[arr.length - 1],
    length: arr.length,
  };
}
console.log(getArrayInfoWithCheck([1, 2, 3]), getArrayInfoWithCheck([]));

// TODO 47: Додавання та видалення
// Напиши функцію addItem(arr, item), яка додає item до масиву (push) і повертає масив. Тести: addItem([1, 2], 3) (повертає [1, 2, 3]).
function addItem(arr, item) {
  arr.push(item);
  return arr;
}
console.log(addItem([1, 2], 3)); // повертає [1, 2, 3]

// TODO 48:
// Напиши функцію pushAndPop(arr, item), яка додає item до масиву (push) і видаляє останній елемент (pop). Повертає масив. Тести: pushAndPop([1, 2], 3), pushAndPop([], 1).
function pushAndPop(arr, item) {
  arr.push(item);
  arr.pop();
  return arr;
}
console.log(pushAndPop([1, 2], 3), pushAndPop([], 1));

// TODO 49:
// Напиши функцію pushAndPopWithCheck(arr, item), яка додає item (push), якщо масив має менше 5 елементів, видаляє останній (pop), якщо має більше 3, і повертає масив. Якщо item не число, поверни "Invalid item". Тести: pushAndPopWithCheck([1, 2], 3), pushAndPopWithCheck([1, 2, 3, 4, 5], 6).
function pushAndPopWithCheck(arr, item) {
  if (typeof item !== 'number') {
    return 'Invalid item';
  }
  if (arr.length < 5) {
    arr.push(item);
    return arr;
  } else if (arr.length > 3) {
    arr.pop();
    return arr;
  }
}
console.log(
  pushAndPopWithCheck([1, 2], 3),
  pushAndPopWithCheck([1, 2, 3, 4, 5], 6)
);

// TODO 50: Маніпуляція з початком
// Напиши функцію addToFront(arr, item), яка додає item на початок масиву (unshift) і повертає масив. Тести: addToFront([2, 3], 1) (повертає [1, 2, 3]).
function addToFront(arr, item) {
  arr.unshift(item);
  return arr;
}
console.log(addToFront([2, 3], 1)); // повертає [(1, 2, 3)]

// TODO 51:
// Напиши функцію shiftAndUnshift(arr, item), яка додає item на початок (unshift) і видаляє перший елемент (shift). Повертає масив. Тести: shiftAndUnshift([2, 3], 1), shiftAndUnshift([], 1).
function shiftAndUnshift(arr, item) {
  arr.unshift(item);
  arr.shift();
  return arr;
}
console.log(shiftAndUnshift([2, 3], 1), shiftAndUnshift([], 1));

// TODO 52:
// Напиши функцію shiftAndUnshiftWithLimit(arr, item), яка додає item на початок, якщо масив має менше 4 елементів, видаляє перший, якщо більше 2, і повертає масив. Якщо item не рядок, поверни "Invalid item". Тести: shiftAndUnshiftWithLimit(["b", "c"], "a"), shiftAndUnshiftWithLimit(["a", "b", "c", "d"], "e").
function shiftAndUnshiftWithLimit(arr, item) {
  if (typeof item !== 'string') {
    return 'Invalid item';
  }
  if (arr.length < 4) {
    arr.unshift(item);
    return arr;
  } else if (arr.length > 2) {
    arr.shift();
    return arr;
  }
}
console.log(
  shiftAndUnshiftWithLimit(['b', 'c'], 'a'),
  shiftAndUnshiftWithLimit(['a', 'b', 'c', 'd'], 'e')
);

// TODO 53: Вирізання масиву
// Напиши функцію extractFirstThree(arr), яка за допомогою slice повертає перші 3 елементи масиву. Тести: extractFirstThree([1, 2, 3, 4]) (повертає [1, 2, 3]).
function extractFirstThree(arr) {
  const newArr = arr.slice(0, 3);
  return newArr;
}
console.log(extractFirstThree([1, 2, 3, 4])); // повертає[1, 2, 3]

// TODO 54:
// Напиши функцію extractMiddle(arr), яка за допомогою slice повертає середню частину масиву (від 1 до length-1). Якщо масив < 2 елементів, поверни "Too short". Тести: extractMiddle([1, 2, 3, 4]), extractMiddle([1]).
function extractMiddle(arr) {
  if (arr < 2) {
    return 'Too short';
  }
  const newArr = arr.slice(1, length - 1);
  return newArr;
}
console.log(extractMiddle([1, 2, 3, 4]), extractMiddle([1]));

// TODO 55:
// Напиши функцію extractEvenMiddle(arr), яка за допомогою slice вирізає середню частину, фільтрує тільки парні числа і повертає масив. Якщо масив < 2, поверни "Too short". Тести: extractEvenMiddle([1, 2, 3, 4, 5]) (середня [2, 3, 4], парні [2, 4]).
function extractEvenMiddle(arr) {
  if (arr < 2) {
    return 'Too short';
  }
  const slicedArray = arr.slice(1, 4);
  const newArr = [];
  for (let i = 0; i <= slicedArray.length; i++) {
    if (i % 2 === 0) {
      newArr.push(slicedArray[i]);
    }
  }
  return newArr;
}
console.log(extractEvenMiddle([1, 2, 3, 4, 5])); // середня[2, 3, 4], парні[2, 4]

// TODO 56: Подвоєння елементів
// Напиши функцію addOne(arr), яка за допомогою forEach додає 1 до кожного елемента і повертає новий масив. Тести: addOne([1, 2, 3]) (повертає [2, 3, 4]).
function addOne(arr) {
  const newArr = [];
  arr.forEach(element => {
    newArr.push(element + 1);
  });
  return newArr;
}
console.log(addOne([1, 2, 3])); // повертає[2, 3, 4]

// TODO 57:
// Напиши функцію doubleArray(arr), яка за допомогою forEach подвоює кожен числовий елемент і повертає новий масив. Якщо масив не містить чисел, поверни "No numbers". Тести: doubleArray([1, 2, 3]), doubleArray(["a", "b"]).
function doubleArray(arr) {
  for (const element of arr) {
    if (typeof element !== 'number') {
      return 'No numbers';
    }
  }
  const newArr = [];
  arr.forEach(element => {
    newArr.push(element * element);
  });
  return newArr;
}
console.log(doubleArray([1, 2, 3]), doubleArray(['a', 'b']));

// TODO 58:
// Напиши функцію doubleEvenArray(arr), яка за допомогою forEach подвоює тільки парні елементи і повертає новий масив. Якщо елемент не число, заміни на 0. Тести: doubleEvenArray([1, 2, 3, 4]) (повертає [1, 4, 3, 8]).
function doubleEvenArray(arr) {
  for (const element of arr) {
    if (typeof element !== 'number') {
      arr[arr.indexOf(element)] = 0; // ? arr[index] index = arr.indexOf(element)
    }
  }
  const newArr = [];
  arr.forEach(element => {
    if (element % 2 === 0) {
      newArr.push(element * 2);
    } else {
      newArr.push(element);
    }
  });
  return newArr;
}
console.log(doubleEvenArray([1, 2, 3, 4])); // повертає[1, 4, 3, 8]
console.log(doubleEvenArray([1, 'a', 3, 4]));

// TODO 59: Квадрати чисел
// Напиши функцію addTwo(arr), яка за допомогою map додає 2 до кожного елемента і повертає новий масив. Тести: addTwo([1, 2, 3]) (повертає [3, 4, 5]).
function addTwo(arr) {
  return arr.map(element => element + 2);
}
console.log(addTwo([1, 2, 3])); // повертає[3, 4, 5]

// TODO 60:
// Напиши функцію squareNumbers(arr), яка за допомогою map повертає новий масив з квадратами елементів. Якщо елемент не число, заміни на 0. Тести: squareNumbers([2, 3, "a"]), squareNumbers([]).
function squareNumbers(arr) {
  const newArr = arr.map(element => {
    if (typeof element !== 'number') {
      return (arr[arr.indexOf(element)] = 0);
    } else {
      return element * element;
    }
  });
  return newArr;
}
console.log(squareNumbers([2, 3, 'a']), squareNumbers([]));

// TODO 61:
// Напиши функцію squarePositiveNumbers(arr), яка за допомогою map підносить до квадрата тільки позитивні числа, негативні заміняє на 0, а не-числа на "Invalid". Тести: squarePositiveNumbers([2, -3, 4, "a"]) (повертає [4, 0, 16, "Invalid"]).
function squarePositiveNumbers(arr) {
  const newArr = arr.map(element => {
    if (typeof element !== 'number') {
      return 'Invalid';
    } else if (element < 0) {
      return (arr[arr.indexOf(element)] = 0);
    } else if (element > 0) {
      return element * element;
    }
  });
  return newArr;
}
console.log(squarePositiveNumbers([2, -3, 4, 'a'])); // повертає[4, 0, 16, 'Invalid']

// TODO 62: Фільтрація непарних
// Напиши функцію filterPositive(arr), яка за допомогою filter повертає масив тільки з позитивними числами. Тести: filterPositive([1, -2, 3]) (повертає [1, 3]).
function filterPositive(arr) {
  return arr.filter(element => element > 0);
}
console.log(filterPositive([1, -2, 3])); // повертає [1, 3]

// TODO 63:
// Напиши функцію filterOdds(arr), яка за допомогою filter повертає масив тільки з непарними числами. Тести: filterOdds([1, 2, 3, 4]), filterOdds([]).
function filterOdds(arr) {
  return arr.filter(element => element % 2 !== 0);
}
console.log(filterOdds([1, 2, 3, 4]), filterOdds([]));

// TODO 64:
// Напиши функцію filterOddsGreaterTen(arr), яка за допомогою filter повертає непарні числа, більші 10. Тести: filterOddsGreaterTen([5, 11, 13, 8, 15]) (повертає [11, 13, 15]).
function filterOddsGreaterTen(arr) {
  return arr.filter(element => element % 2 !== 0 && element > 10);
}
console.log(filterOddsGreaterTen([5, 11, 13, 8, 15])); // повертає[11, 13, 15]

// TODO 65: Комбінація методів
// Напиши функцію positiveDoubles(arr), яка фільтрує позитивні числа і подвоює їх (map). Тести: positiveDoubles([1, -2, 3]) (повертає [2, 6]).
function positiveDoubles(arr) {
  return arr.filter(element => element > 0).map(element => element * 2);
}
console.log(positiveDoubles([1, -2, 3])); // повертає[2, 6]

// TODO 66:
// Напиши функцію evenSquares(arr), яка фільтрує парні числа і повертає їх квадрати (map). Тести: evenSquares([1, 2, 3, 4]), evenSquares([1, 3]).
function evenSquares(arr) {
  return arr
    .filter(element => element % 2 === 0)
    .map(element => element * element);
}
console.log(evenSquares([1, 2, 3, 4]), evenSquares([1, 3]));

// TODO 67:
// Напиши функцію evenSquaresGreaterTwenty(arr), яка фільтрує парні числа > 20 і повертає їх квадрати. Якщо немає таких, поверни "No matches". Тести: evenSquaresGreaterTwenty([10, 22, 24, 18]) (повертає [484, 576]), evenSquaresGreaterTwenty([2, 4]).
function evenSquaresGreaterTwenty(arr) {
  return arr
    .filter(element => element % 2 === 0 && element > 20)
    .map(element => element * element);
}
console.log(
  evenSquaresGreaterTwenty([10, 22, 24, 18]),
  evenSquaresGreaterTwenty([2, 4])
); // повертає[484, 576]

// TODO 68: Обробка оцінок
// Напиши функцію filterAboveFifty(scores), яка фільтрує оцінки > 50 і повертає масив. Тести: filterAboveFifty([40, 60, 70]) (повертає [60, 70]).
function filterAboveFifty(scores) {
  return scores.filter(element => element > 50);
}
console.log(filterAboveFifty([40, 60, 70])); // повертає[60, 70]

// TODO 69:
// Напиши функцію processScores(scores), яка фільтрує оцінки > 50 і перетворює на "Pass", якщо > 70, або "Fail" (за допомогою map). Тести: processScores([60, 80, 40, 90])
function processScores(scores) {
  return scores
    .filter(element => element > 50)
    .map(element => {
      if (element > 70) {
        return (element = 'Pass');
      } else {
        return (element = 'Fail');
      }
    });
}
console.log(processScores([60, 80, 40, 90]));

// TODO 70:
// Напиши функцію processScoresWithAverage(scores), яка фільтрує оцінки > 50, перетворює на "Pass" або "Fail", обчислює середню оцінку (якщо є), і повертає об’єкт {results: [масив статусів], average: середня}. Якщо немає, поверни "No valid scores". Тести: processScoresWithAverage([60, 80, 40, 90]) (results: ["Fail", "Pass", "Pass"], average: 76.67), processScoresWithAverage([30, 40]).
function processScoresWithAverage(scores) {
  const object = {};
  let total = 0;
  object.results = scores.map(element => {
    if (element > 50) {
      return 'Pass';
    } else {
      return 'Fail';
    }
  });
  scores.forEach(element => {
    total += element;
    object.avarege = total / scores.length;
  });
  return object;
}
console.log(
  processScoresWithAverage([60, 80, 40, 90]),
  processScoresWithAverage([30, 40])
);

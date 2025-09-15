// TODO 1: Масив кольорів
// * Оголоси змінну colors. Надай їй значення — масив рядків "red", "green", "blue", "yellow".
const colors = ['red', 'green', 'blue', 'yellow'];
console.log(colors); // ["red", "green", "blue", "yellow"]

// TODO 2: Масив тварин
// * Оголоси змінну animals. Присвой їй масив рядків "cat", "dog", "elephant", "tiger".
const animals = ['cat', 'dog', 'elephant', 'tiger', 'lion'];
console.log(animals); // ["cat", "dog", "elephant", "tiger", "lion"]

// TODO 3: Масив мов
// * Оголоси змінну languages. Присвой їй масив рядків "JavaScript", "Python", "C++", "Ruby".
const languages = ['JavaScript', 'Python', 'C++', 'Ruby', 'Go'];
console.log(languages); // ["JavaScript", "Python", "C++", "Ruby", "Go"]

// TODO 4: Об'єднання масивів
// * Оголоси два масиви: fruits і colors. Створи новий масив combined, який містить усі елементи з обох масивів.
const fruits = ['apple', 'plum', 'pear', 'orange'];
const combined = fruits.concat(colors);
console.log(combined); // ["apple", "plum", "pear", "orange", "red", "green", "blue", "yellow"]

// TODO 5: Пошук елемента
// * Оголоси масив animals. Перевір, чи містить він елемент "elephant".
console.log(animals.includes('elephant')); // true
console.log(animals[2]); // 'elephant'
console.log(animals[4]); // undefined

// TODO 6: Довжина масиву
// * Оголоси масив languages. Виведи кількість елементів у ньому.
console.log(languages.length); // 4

// TODO 7: Елементи масиву кольорів
// * Оголоси масив colors з елементами "red", "green", "blue", "yellow".
// * Оголоси три змінні: firstColor — перший елемент масиву; thirdColor — третій елемент масиву; lastColor — останній елемент масиву
const firstColor = colors[0];
const thirdColor = colors[2];
const lastColor = colors[colors.length - 1];
console.log(firstColor); // "red"
console.log(thirdColor); // "blue"
console.log(lastColor); // "yellow"

// TODO 8: Елементи масиву тварин
// * Оголоси масив animals з елементами "cat", "dog", "elephant", "tiger", "lion".
// * Оголоси три змінні: secondAnimal — другий елемент масиву; fourthAnimal — четвертий елемент масиву; lastAnimal — останній елемент масиву
const secondAnimal = animals[1];
const fourthAnimal = animals[3];
const lastAnimal = animals[animals.length - 1];
console.log(secondAnimal); // "dog"
console.log(fourthAnimal); // "tiger"
console.log(lastAnimal); // "lion"

// TODO 9: Елементи масиву мов
// * Оголоси масив languages з елементами "JavaScript", "Python", "C++", "Ruby", "Go".
// * Оголоси три змінні: firstLang — перший елемент; middleLang — третій елемент; lastLang — останній елемент
const firstLang = languages[0];
const middleLang = languages[2];
const lastLang = languages[languages.length - 1];
console.log(firstLang); // "JavaScript"
console.log(middleLang); // "C++"
console.log(lastLang); // "Go"

// TODO 10: Вивести перший і останній елемент
// * Оголоси масив fruits з елементами "apple", "plum", "pear", "orange".
// * Виведи перший і останній елемент масиву.
console.log(fruits[0]); // "apple"
console.log(fruits[fruits.length - 1]); // "orange"

// TODO 11: Заміна середнього елемента
// * Оголоси масив colors з елементами "red", "green", "blue", "yellow".
// * Замінити третій елемент на "purple".
colors[2] = 'purple';
console.log(colors); // ["red", "green", "purple", "yellow"]

// TODO 12: Вивести всі непарні індекси
// * Оголоси масив languages з елементами "JavaScript", "Python", "C++", "Ruby", "Go".
// * Виведи всі елементи, що мають непарні індекси.
const newLanguges = [];
for (let i = 0; i < languages.length; i++) {
  if (i % 2 !== 0) {
    newLanguges.push(languages[i]);
  }
}
console.log(newLanguges); // ["Python", "Ruby"]

// TODO 13: Заміна кольорів
// * Оголоси змінну colors1 з масивом ["red", "green", "blue", "yellow"].
// * Заміни "green" на "lime", а "yellow" на "gold".
const colors1 = ['red', 'green', 'blue', 'yellow'];
for (let i = 0; i < colors1.length; i++) {
  if (colors1[i] === 'green') {
    colors1[i] = 'lime';
  } else if (colors1[i] === 'yellow') {
    colors1[i] = 'gold';
  }
}
console.log(colors1); // ["red", "lime", "blue", "gold"]

// TODO 14: Заміна тварин
// * Оголоси змінну animals1 з масивом ["cat", "dog", "elephant", "tiger"].
// * Заміни "dog" на "fox", а "tiger" на "leopard".
const animals1 = ['cat', 'dog', 'elephant', 'tiger'];
for (let i = 0; i < animals1.length; i++) {
  if (animals1[i] === 'dog') {
    animals1[i] = 'fox';
  } else if (animals1[i] === 'tiger') {
    animals1[i] = 'leopard';
  }
}
console.log(animals1); // ["cat", "fox", "elephant", "leopard"]

// TODO 15: Заміна мов програмування
// * Оголоси змінну languages1 з масивом ["JavaScript", "Python", "C++", "Ruby"].
// * Заміни "Python" на "TypeScript", а "Ruby" на "Rust".
const languages1 = ['JavaScript', 'Python', 'C++', 'Ruby'];
for (let i = 0; i < languages1.length; i++) {
  if (languages1[i] === 'Python') {
    languages1[i] = 'TypeScript';
  } else if (languages1[i] === 'Ruby') {
    languages1[i] = 'Rust';
  }
}
console.log(languages1); // ["JavaScript", "TypeScript", "C++", "Rust"]

// TODO 16: Масове оновлення
// * Оголоси масив fruits1 з елементами "apple", "plum", "pear", "orange", "kiwi".
// * Заміни "plum" на "peach", "orange" на "banana", "kiwi" на "mango".
const fruits1 = ['apple', 'plum', 'pear', 'orange', 'kiwi'];
for (let i = 0; i < fruits1.length; i++) {
  if (fruits1[i] === 'plum') {
    fruits1[i] = 'peach';
  } else if (fruits1[i] === 'orange') {
    fruits1[i] = 'banana';
  } else if (fruits1[i] === 'kiwi') {
    fruits1[i] = 'mango';
  }
}
console.log(fruits1); // ["apple", "peach", "pear", "banana", "mango"]

// TODO 17: Заміна за умовою
// * Оголоси масив colors з елементами "red", "green", "blue", "green", "yellow".
// * Замінити всі "green" на "lime".
const colors2 = ['red', 'green', 'blue', 'green', 'yellow'];
for (let i = 0; i < colors2.length; i++) {
  if (colors2[i] === 'green') {
    colors2[i] = 'lime';
  }
}
console.log(colors2); // ["red", "lime", "blue", "lime", "yellow"]

// TODO 18: Заміна останнього елемента
// * Оголоси масив languages з елементами "JavaScript", "Python", "C++", "Ruby".
// * Замінити останній елемент на "Go".
const languages2 = ['JavaScript', 'Python', 'C++', 'Ruby'];
languages2[languages2.length - 1] = 'Go';
console.log(languages); // ["JavaScript", "Python", "C++", "Go"]

// TODO 19: Кількість кольорів
// * Створи функцію getColorCount(colors), яка приймає масив рядків — назви кольорів.
// * Функція повинна повертати кількість елементів у масиві.
function getColorCount(colors) {
  return colors.length;
}
console.log(getColorCount(['red', 'green', 'blue', 'yellow'])); // 4
console.log(getColorCount(['red', 'blue'])); // 2
console.log(getColorCount([])); // 0

// TODO 20: Кількість тварин
// * Створи функцію countAnimals(animals), яка приймає масив назв тварин.
// * Функція повинна повертати кількість елементів у масиві.
function countAnimals(animals) {
  return animals.length;
}
console.log(countAnimals(['cat', 'dog', 'elephant'])); // 3
console.log(countAnimals(['lion'])); // 1
console.log(countAnimals([])); // 0

// TODO 21: Кількість мов програмування
// * Створи функцію languageCount(langs), яка приймає масив назв мов програмування.
// * Функція повинна повертати кількість елементів у масиві.
function languageCount(langs) {
  return langs.length;
}
console.log(languageCount(['JavaScript', 'Python', 'C++', 'Ruby', 'Go'])); // 5
console.log(languageCount(['JavaScript', 'Python'])); // 2
console.log(languageCount([])); // 0

// TODO 22: Підрахунок фруктів і кольорів
// * Створи функцію totalItems(fruits, colors), яка приймає два масиви.
// * Функція повинна повертати загальну кількість елементів у двох масивах.
function totalItems(fruits, colors) {
  return fruits.length + colors.length;
}
console.log(totalItems(['apple', 'banana'], ['red', 'green', 'blue'])); // 5

// TODO 23: Підрахунок непорожніх замовлень
// * Створи функцію countNonEmptyOrders(orders), яка приймає масив замовлень (кожне замовлення — це масив продуктів).
// * Функція повинна повертати кількість замовлень, у яких є хоча б один продукт.
function countNonEmptyOrders(orders) {
  let total = 0;
  for (let i = 0; i < orders.length; i++) {
    if (orders[i].length >= 1) {
      total++;
    }
  }
  return total;
}
console.log(countNonEmptyOrders([['apple', 'banana'], [], ['pear'], []])); // 2

// TODO 24: Підрахунок унікальних елементів
// * Створи функцію countUnique(items), яка приймає масив рядків.
// * Функція повинна повертати кількість унікальних елементів.
function countUnique(items) {
  const uniqItems = new Set(items);
  return uniqItems.size;
}
console.log(countUnique(['apple', 'banana', 'apple', 'pear', 'banana'])); // 3

// TODO 25:
// * Створи функцію getLastColorMeta(colors), яка приймає масив кольорів.
// * Функція повинна повертати масив з двох елементів: індекс останнього елемента; значення останнього елемента
function getLastColorMeta(colors) {
  const newArr = [];
  newArr.push(colors.indexOf(colors[colors.length - 1]));
  newArr.push(colors[colors.length - 1]);
  return newArr;
}
console.log(getLastColorMeta(['red', 'green', 'blue', 'yellow'])); // [3, "yellow"]
console.log(getLastColorMeta(['red', 'green', 'blue'])); // [2, "blue"]
console.log(getLastColorMeta(['red'])); // [0, "red"]

// TODO 26:
// * Створи функцію getLastAnimalMeta(animals), яка приймає масив назв тварин.
// * Функція повинна повертати масив з індексом і значенням останнього елемента.
function getLastAnimalMeta(animals) {
  const newArr = [];
  newArr.push(animals.indexOf(animals[animals.length - 1]));
  newArr.push(animals[animals.length - 1]);
  return newArr;
}
console.log(getLastAnimalMeta(['cat', 'dog', 'elephant', 'tiger'])); // [3, "tiger"]
console.log(getLastAnimalMeta(['cat', 'dog'])); // [1, "dog"]
console.log(getLastAnimalMeta(['elephant'])); // [0, "elephant"]

// TODO 27:
// * Створи функцію getLastLangMeta(langs), яка приймає масив назв мов програмування.
// * Функція повинна повертати масив з індексом і значенням останнього елемента.
function getLastLangMeta(langs) {
  const newArr = [];
  newArr.push(langs.indexOf(langs[langs.length - 1]));
  newArr.push(langs[langs.length - 1]);
  return newArr;
}
console.log(getLastLangMeta(['JavaScript', 'Python', 'C++', 'Ruby', 'Go'])); // [4, "Go"]
console.log(getLastLangMeta(['JavaScript', 'Python', 'C++'])); // [2, "C++"]
console.log(getLastLangMeta(['JavaScript'])); // [0, "JavaScript"]

// TODO 28: Повернути останній елемент, якщо масив не порожній
// * Створи функцію getLastIfExists(arr), яка повертає останній елемент масиву, якщо він не порожній. Якщо порожній — повертає "No items".
function getLastIfExists(arr) {
  if (arr.length === 0) {
    return 'No items';
  }
  return arr[arr.length - 1];
}
console.log(getLastIfExists(['apple', 'banana', 'pear'])); // "pear"
console.log(getLastIfExists([])); // "No items"

// TODO 29: Повернути тип останнього елемента
// * Створи функцію getLastType(arr), яка повертає тип (typeof) останнього елемента масиву.
function getLastType(arr) {
  return typeof arr[arr.length - 1];
}
console.log(getLastType(['apple', 42, true])); // "boolean"
console.log(getLastType([null, 'text'])); // "string"
console.log(getLastType([100])); // "number"

// TODO 30: Повернути довжину останнього рядка
// * Створи функцію getLastStringLength(arr), яка приймає масив рядків і повертає довжину останнього рядка.
function getLastStringLength(arr) {
  return arr[arr.length - 1].length;
}
console.log(getLastStringLength(['apple', 'banana', 'kiwi'])); // 4
console.log(getLastStringLength(['one'])); // 3

// TODO 31:
// * Створи функцію getExtremeColors(colors), яка приймає масив кольорів.
// * Функція повинна повертати масив з двох елементів: перший і останній колір.
function getExtremeColors(colors) {
  const newArr = [];
  newArr.push(colors[0]);
  newArr.push(colors[colors.length - 1]);
  return newArr;
}
console.log(getExtremeColors(['red', 'green', 'blue', 'yellow'])); // ["red", "yellow"]
console.log(getExtremeColors(['lime', 'cyan'])); // ["lime", "cyan"]
console.log(getExtremeColors(['purple'])); // ["purple", "purple"]

// TODO 32:
// * Створи функцію getExtremeAnimals(animals), яка приймає масив назв тварин.
// * Функція повинна повертати масив з першою і останньою твариною.
function getExtremeAnimals(animals) {
  const newArr = [];
  newArr.push(animals[0]);
  newArr.push(animals[animals.length - 1]);
  return newArr;
}
console.log(getExtremeAnimals(['cat', 'dog', 'elephant', 'tiger'])); // ["cat", "tiger"]
console.log(getExtremeAnimals(['lion', 'zebra'])); // ["lion", "zebra"]
console.log(getExtremeAnimals(['fox'])); // ["fox", "fox"]

// TODO 33:
// * Створи функцію getExtremeLanguages(langs), яка приймає масив назв мов програмування.
// * Функція повинна повертати масив з першою і останньою мовою.
function getExtremeLanguages(langs) {
  const newArr = [];
  newArr.push(langs[0]);
  newArr.push(langs[langs.length - 1]);
  return newArr;
}
console.log(getExtremeLanguages(['JavaScript', 'Python', 'C++', 'Ruby', 'Go'])); // ["JavaScript", "Go"]
console.log(getExtremeLanguages(['Rust', 'TypeScript'])); // ["Rust", "TypeScript"]
console.log(getExtremeLanguages(['Java'])); // ["Java", "Java"]

// TODO 34: Порівняння крайніх значень
// * Створи функцію isExtremeEqual(arr), яка повертає true, якщо перший і останній елемент масиву однакові, інакше — false.
function isExtremeEqual(arr) {
  return arr[0] === arr[arr.length - 1];
}
console.log(isExtremeEqual(['apple', 'banana', 'apple'])); // true
console.log(isExtremeEqual(['red', 'green', 'blue'])); // false
console.log(isExtremeEqual(['one'])); // true

// TODO 35: Об'єднання крайніх значень у рядок
// * Створи функцію joinExtremes(arr), яка повертає рядок, що складається з першого і останнього елемента, розділених дефісом.
function joinExtremes(arr) {
  return `${arr[0]}-${arr[arr.length - 1]}`;
  //   const newArr = [];
  //   newArr.push(arr[0]);
  //   newArr.push(arr[arr.length - 1]);
  //   return newArr.join('-');
}
console.log(joinExtremes(['apple', 'banana', 'pear'])); // "apple-pear"
console.log(joinExtremes(['Mars', 'Venus'])); // "Mars-Venus"
console.log(joinExtremes(['Earth'])); // "Earth-Earth"

// TODO 36: Видалення крайніх елементів
// * Створи функцію removeExtremes(arr), яка повертає новий масив без першого і останнього елемента.
function removeExtremes(arr) {
  return arr.slice(1, -1);

  //   arr.pop();
  //   arr.shift();
  //   return arr;
}
console.log(removeExtremes(['apple', 'banana', 'pear', 'kiwi'])); // ["banana", "pear"]
console.log(removeExtremes(['red', 'blue'])); // []
console.log(removeExtremes(['one'])); // []

// TODO 37: analyzeExtremes(arr)
// * Функція приймає масив довільної довжини.
// * Виводить у консоль: перший елемент; останній елемент; чи однакові вони (true / false); рядок з першим і останнім, розділених дефісом; довжину масиву; середній елемент (один або два — залежно від парності)
function analyzeExtremes(arr) {
  const first = arr[0];
  console.log(`First: ${first}`);
  const last = arr[arr.length - 1];
  console.log(`Last: ${last}`);
  const areEqual = first === last;
  console.log(`Are Egual: ${areEqual}`);
  const joined = `${first}-${last}`;
  console.log(`Joined: ${joined}`);
  const length = arr.length;
  console.log(`Length: ${length}`);
  const middleIdx = Math.floor(length / 2);
  if (length % 2 !== 0) {
    console.log(`Middle: ${arr[middleIdx]}`);
  } else {
    console.log(`Middle: ${arr[middleIdx - 1]} and ${arr[middleIdx]}`);
  }
}
analyzeExtremes(['apple', 'banana', 'apple']); // First: "apple"; Last: "apple"; Are Equal: true; Joined: "apple-apple"; Length: 3; Middle: "banana"

// TODO 38: filterAndReport(arr)
// * Функція приймає масив рядків.
// * Виводить у консоль: довжину початкового масиву; кількість елементів, довжина яких > 4; чи є такі елементи; перший і останній з них (якщо є)
function filterAndReport(arr) {
  const originLength = arr.length;
  console.log(`Original Length: ${originLength}`);
  let filteredLength = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].length > 4) {
      filteredLength += 1;
    }
  }
  console.log(`Filtered Length: ${filteredLength}`);
  const isEmpty = filteredLength === 0;
  console.log(isEmpty);
  const filtered = arr.filter(item => item.length > 4);
  if (filtered.length > 0) {
    const first = filtered[0];
    const last = filtered[filtered.length - 1];
    console.log(`Extremes: [${first}, ${last}]`);
  }
}
filterAndReport(['apple', 'banana', 'pear', 'kiwi']); // Original Length: 4; Filtered Length: 3; Is Empty: false; Extremes: ["apple", "kiwi"]

// TODO 39: extremeStats(arr)
// * Функція приймає масив чисел.
// * Виводить у консоль: перше число; останнє число; мінімальне значення; максимальне значення; середнє арифметичне; суму першого і останнього; чи однакові перше і останнє
// Приклад виклику:
function extremeStats(arr) {
  const first = arr[0];
  console.log(`First: ${first}`);
  const last = arr[arr.length - 1];
  console.log(`Last: ${last}`);
  const min = Math.min(...arr);
  console.log(`Min: ${min}`);
  const max = Math.max(...arr);
  console.log(`Max: ${max}`);
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  const average = sum / arr.length;
  console.log(`Average: ${average}`);
  const exstremeSum = first + last;
  console.log(`Extreme Sum: ${exstremeSum}`);
  const isSymmetric = first === last;
  console.log(`Is Symmetric: ${isSymmetric}`);
}
extremeStats([10, 20, 30, 40, 10]); // First: 10; Last: 10; Min: 10; Max: 40; Average: 22; Extreme Sum: 20; Is Symmetric: true

// TODO 40:
// Пошук екстремумів вручну (замісь Math.min і Math.max вручну знайти найбільше і найменше число масиву)
function extreme(arr) {
  let min = arr[0];
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) {
      min = arr[i];
    }
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  const res = { min, max };
  console.log(res);
}
extreme([10, 20, 30, 40, 10]);

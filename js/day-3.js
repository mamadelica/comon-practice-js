// TODO 1: Максимальний елемент масиву
// Напиши функцію, яка приймає масив чисел і повертає його найбільший елемент.
function maxEl(arr) {
  const max = Math.max(...arr);
  return max;
}
console.log(maxEl([1, 3, 2, 6, 10]));

// TODO 2:Фільтрація парних чисел
// Створи функцію, яка з масиву чисел повертає новий масив, що містить лише парні числа.
function getEvenNumber(arr) {
  const evenNumb = arr.filter(el => el % 2 === 0);
  return evenNumb;
}
console.log(getEvenNumber([1, 3, 2, 6, 10]));

// TODO 3:Класифікація за віком
// Напиши функцію, яка приймає об'єкт з полем age і повертає рядок "Дорослий", якщо вік більше або дорівнює 18, і "Дитина" — якщо менше.
function isAdult(obj) {
  if (obj.age > 18) {
    return 'Adult';
  } else {
    return 'Child';
  }
}
console.log(isAdult({ age: 20 }));

// TODO 4:Пошук мінімального значення в об'єкті
// Дано об'єкт, де ключі — це назви товарів, а значення — їх ціни. Напиши функцію, яка повертає назву товару з найменшою ціною.
// * через цикл for...in:
// function getMinPrice(obj) {
//   let minKey = null;
//   let minValue = Infinity;
//   for (const key in obj) {
//     if (obj[key] < minValue) {
//       minKey = key;
//       minValue = obj[key];
//     }
//   }
//   return `${minKey}: ${minValue}`;
// }

// * ччерез Object.entries() та reduce:
function getMinPrice(obj) {
  return Object.entries(obj).reduce((minEntry, currentEntry) => {
    const [, minValue] = minEntry;
    const [, currentValue] = currentEntry;
    return currentValue < minValue ? currentEntry : minEntry;
  });
}
console.log(getMinPrice({ apple: 5, banana: 10, pear: 15 }));
// TODO 5:Перевірка на паліндром
// Створи функцію, яка перевіряє, чи є заданий рядок паліндромом (однаково читається зліва направо і справа наліво).
function isPalindrome(str) {}
console.log(isPalindrome('abrarba'));
console.log(isPalindrome('abaracadabra'));

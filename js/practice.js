const testTasks = [
  { id: '1', text: 'Buy milk', completed: false },
  {
    id: '2',
    text: 'Read chapter 3 of book',
    completed: true,
    tags: ['reading', 'home'],
  },
  { id: '3', text: 'Write blog draft', completed: false, tags: ['work'] },
  {
    id: '4',
    text: 'Buy groceries: eggs, bread',
    completed: false,
    tags: ['grocery'],
  },
  { id: '5', text: 'Call Anna about meeting', completed: true, tags: [] }, // tags present but empty
  {
    id: '6',
    text: 'Refactor todo utils',
    completed: false,
    tags: ['work', 'refactor'],
  },
  { id: '7', text: 'Buy milk (almond)', completed: false }, // similar text to id '1'
  { id: '8', text: 'Archive old notes', completed: true, tags: ['archive'] },
  { id: '9', text: 'Plan weekend trip', completed: false, tags: ['personal'] },
  {
    id: '10',
    text: 'Read chapter 4 of book',
    completed: false,
    tags: ['reading'],
  },
];

const newTask = {
  id: '11',
  text: 'Read chapter 4 of books',
  completed: true,
  tags: ['archive'],
};

// TODO 1: addTask(tasks, task) - Додає новий таск у кінець списку і повертає новий масив. Якщо id вже існує — повертає оригінальний масив (без мутацій).

function addTask(testTasks, newTask) {
  const newTaskId = newTask.id;
  const idArr = testTasks.map(task => task.id);
  const newTestTasks = testTasks.map(task => task);
  if (!idArr.includes(newTaskId)) {
    newTestTasks.push(newTask);
    return newTestTasks;
  } else {
    return testTasks;
  }
}
// addTask(testTasks, newTask);
// console.log(testTasks);
// console.log(addTask(testTasks, newTask));

// TODO 2: removeTask(tasks, id) - Видаляє таск з заданим id. Якщо id не знайдено — повертає оригінал.
function removeTask(testTasks, id) {
  const newTestTasks = testTasks.filter(task => task.id !== id);
  if (testTasks.length === newTestTasks.length) {
    return testTasks;
  }
  return newTestTasks;
}
// console.log(removeTask(testTasks, '5'));
// console.log(removeTask(testTasks, '12'));

// TODO 3: toggleTask(tasks, id) - Інвертує поле completed у таска з id. Повертає новий масив. Якщо id не знайдено — повертає оригінал.
// function toggleTask(testTasks, id) {
//   const newTestTasks = testTasks.map(task => {
//     if (task.id === id) {
//       task.completed = !task.completed;
//       return task;
//     }
//     return task;
//   });
//   return newTestTasks;
// }

function toggleTask(testTasks, id) {
  // Якщо id відсутній — повертати оригінальний масив
  if (!testTasks.some(task => task.id === id)) return testTasks;

  // Іммутативно повертаємо новий масив, замінюючи тільки знайдений таск новим об'єктом
  return testTasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
}
// console.log(toggleTask(testTasks, '3'));
// console.log(toggleTask(testTasks, '12'));

console.log(a);
const a = 10;
console.log(a);

// IndexedDB 設定
const DB_NAME = 'TodoApp';
const DB_VERSION = 1;
const STORE_NAME = 'todos';

let db = null;

// IndexedDB を開く
function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };

    request.onupgradeneeded = (event) => {
      const database = event.target.result;
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
      }
    };
  });
}

// 全タスクを取得
function getAllTodos() {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readonly');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.getAll();

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
  });
}

// タスクを追加
function addTodo(text) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const todo = { text, completed: false, createdAt: Date.now() };
    const request = store.add(todo);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve({ ...todo, id: request.result });
  });
}

// タスクを更新
function updateTodo(id, changes) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const getRequest = store.get(id);

    getRequest.onerror = () => reject(getRequest.error);
    getRequest.onsuccess = () => {
      const todo = { ...getRequest.result, ...changes };
      const putRequest = store.put(todo);
      putRequest.onerror = () => reject(putRequest.error);
      putRequest.onsuccess = () => resolve(todo);
    };
  });
}

// タスクを削除
function deleteTodo(id) {
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const request = store.delete(id);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve();
  });
}

// タスク要素を作成
function createTodoElement(todo) {
  const li = document.createElement('li');
  li.className = 'todo-item' + (todo.completed ? ' completed' : '');
  li.dataset.id = todo.id;

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = todo.completed;
  checkbox.addEventListener('change', async () => {
    await updateTodo(todo.id, { completed: checkbox.checked });
    li.classList.toggle('completed', checkbox.checked);
  });

  const span = document.createElement('span');
  span.textContent = todo.text;

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = '削除';
  deleteBtn.addEventListener('click', async () => {
    await deleteTodo(todo.id);
    li.remove();
  });

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  return li;
}

// 画面を初期化
async function init() {
  await openDB();

  const form = document.getElementById('todo-form');
  const input = document.getElementById('todo-input');
  const list = document.getElementById('todo-list');

  // 既存のタスクを表示
  const todos = await getAllTodos();
  todos.forEach((todo) => {
    list.appendChild(createTodoElement(todo));
  });

  // フォーム送信時の処理
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    const todo = await addTodo(text);
    list.appendChild(createTodoElement(todo));
    input.value = '';
    input.focus();
  });
}

// アプリ開始
init();

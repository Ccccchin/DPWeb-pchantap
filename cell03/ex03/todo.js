const listContainer = document.getElementById('ft_list');
const newBtn = document.getElementById('new-btn');
const COOKIE_NAME = 'ft_todo_list';

function saveTodosToCookie() {
  const todos = Array.from(listContainer.children).map((item) => item.textContent);
  const encoded = encodeURIComponent(JSON.stringify(todos));
  // Persist for 30 days across browser restarts
  const maxAge = 60 * 60 * 24 * 30;
  document.cookie = `${COOKIE_NAME}=${encoded}; max-age=${maxAge}; path=/; SameSite=Lax`;
}

function loadTodosFromCookie() {
  const cookies = document.cookie ? document.cookie.split('; ') : [];
  const match = cookies.find((row) => row.startsWith(`${COOKIE_NAME}=`));

  if (!match) {
    return [];
  }

  try {
    const rawValue = match.slice(COOKIE_NAME.length + 1);
    const parsed = JSON.parse(decodeURIComponent(rawValue));
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

function createTodoElement(text, insertAtTop = true) {
  const item = document.createElement('div');
  item.textContent = text;

  item.addEventListener('click', () => {
    const confirmed = confirm(`Do you want to remove "${text}"?`);
    if (confirmed) {
      item.remove();
      saveTodosToCookie();
    }
  });

  if (insertAtTop) {
    listContainer.prepend(item);
  } else {
    listContainer.appendChild(item);
  }
}

// Initialize list from cookie (empty if missing)
const initialTodos = loadTodosFromCookie();
initialTodos.forEach((todoText) => createTodoElement(todoText, false));

// Create new TO DO at the top of #ft_list
newBtn.addEventListener('click', () => {
  const input = prompt('Enter a new TO DO:');
  if (input === null) {
    return;
  }

  const trimmed = input.trim();
  if (trimmed === '') {
    return;
  }

  createTodoElement(trimmed, true);
  saveTodosToCookie();
});
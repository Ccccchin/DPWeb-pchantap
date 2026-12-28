$(function () {
  const $listContainer = $('#ft_list');
  const COOKIE_NAME = 'ft_todo_list';

  function saveTodosToCookie() {
    const todos = $listContainer
      .children()
      .map(function () {
        return $(this).text();
      })
      .get();

    const encoded = encodeURIComponent(JSON.stringify(todos));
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
    const $item = $('<div></div>').text(text);

    $item.on('click', function () {
      if (confirm(`Do you want to remove "${text}"?`)) {
        $item.remove();
        saveTodosToCookie();
      }
    });

    if (insertAtTop) {
      $listContainer.prepend($item);
    } else {
      $listContainer.append($item);
    }
  }

  loadTodosFromCookie().forEach(function (todoText) {
    createTodoElement(todoText, false);
  });

  $('#new-btn').on('click', function () {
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
});

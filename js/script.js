/// Temproary data storage for todo items
let todos = [];

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const dateInput = document.getElementById('todo-date');

input.addEventListener('submit', e => {
    e.preventDefault();
    addTodo();
})

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

/// Function to add a new todo item
function addTodo() {
    const text = input.value.trim();
    const date = dateInput.value;

    /// Basic validation to ensure both fields are filled
    if (text === '' || date === '') {
        alert('Please enter a todo item and select a due date.');
    } else {
        // Add the new todo to the array
        todos.push({
            id: Date.now(),
            text,
            date,
            done: false
        });

        // Clear the input fields after adding the todo
        input.value = '';
        dateInput.value = '';

        // Display the updated list of todos
        saveTodos();
        displayTodos();
    }
}

/// Function to render todo items to the DOM
function displayTodos() {
    const list = document.getElementById('todo-list');
    const filter = document.getElementById('filter').value;

    list.innerHTML = '';

    let filtered = todos;

    if (filter === 'done') filtered = todos.filter(t => t.done);
    if (filter === 'incomplete') filtered = todos.filter(t => !t.done);

    if (!filtered.length) {
        list.innerHTML = `<p class="text-center text-gray-400>No Tasks yet</p>`;
        return;
    }

    // Render each todo item
    filtered.forEach((todo) => {
        list.innerHTML += `
        <li class="flex items-center justify-between bg-gray-50 p-3 rounded-lg shadow-sm">
            <div class="flex items-center gap-2">
                <input type="checkbox" ${todo.done ? 'checked' : ''}
                    onclick="toggleTodo(${todo.id})">

                <span class="${todo.done ? 'line-through text-gray-400' : ''}">
                    ${todo.text}
                    <span class="text-xs text-gray-400">(${todo.date})</span>
                </span>
            </div>
            <button onclick="deleteTodo(${todo.id})" class="text-red-500 hover:text-red-700">
                ✕
            </button>
            <hr />
        </li>`;
    });
}

function toggleTodo(id) {
    todos = todos.map(t =>
        t.id === id ? {
            ...t,
            done: !t.done
        } : t
    );

    saveTodos();
    displayTodos();
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    displayTodos();
}

function deleteAllTodo() {
    // Clear the todos array
    todos = [];
    saveTodos();
    displayTodos();
}

displayTodos();
let todos = [];
let originalTodos = [];
let isSorted = false;

function addTodo() {
    const todoInput = document.getElementById('todo-input');
    const todoDate = document.getElementById('todo-date');

    if (todoInput.value.trim() === '' || todoDate.value === '') {
        alert('Please enter both a todo item and a due date.');
    } else {
        const newTodo = {
            todo: todoInput.value.trim(),
            date: todoDate.value
        };
        todos.push(newTodo);
        originalTodos.push({...newTodo});

        todoInput.value = '';
        todoDate.value = '';
        
        isSorted = false; 
        renderTodos();
    }
}

function filterTodos() {
    if (!isSorted) {
        todos.sort((a, b) => {
            return new Date(a.date) - new Date(b.date);
        });
        isSorted = true;
    } else {
        todos = [...originalTodos];
        isSorted = false;
    }
    renderTodos();
}

function renderTodos() {
    const todoList = document.getElementById('todo-list');
    todoList.innerHTML = '';

    const filterBtn = document.querySelector('button[onclick="filterTodos()"]');
    if (filterBtn) {
        filterBtn.innerText = isSorted ? "Reset Order" : "Filter By Date";
    }

    if (todos.length === 0) {
        todoList.innerHTML = '<tr><td colspan="3" class="text-center p-4 border text-gray-500">No todos available</td></tr>';
        return;
    }

    todos.forEach((item, index) => {
        todoList.innerHTML += `
        <tr class="border-b hover:bg-gray-50">
            <td class="p-3 break-words max-w-[50px] text-center border">${item.todo}</td>
            <td class="p-3 text-center border">${item.date}</td>
            <td class="p-3 text-center border">
                <button 
                    onclick="deleteTodo(${index})" 
                    class="px-4 py-1 rounded text-white bg-green-500 hover:bg-green-600">
                    DONE
                </button>
            </td>
        </tr>`;
    });
}

function deleteTodo(index) {
    const itemToDelete = todos[index];
    originalTodos = originalTodos.filter(item => item !== itemToDelete);
    
    todos.splice(index, 1);
    renderTodos();
}

function deleteAllTodos() {
    todos = [];
    originalTodos = [];
    isSorted = false;
    renderTodos();
}
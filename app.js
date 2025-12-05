const inpuEl = document.getElementById('text-todo');
const addBtn = document.getElementById('add-btn');
const listContainer = document.getElementById('todo-list');

 
let todos = [];

addBtn.addEventListener('click', function () {
    const text = inpuEl.value.trim();

    if (text === "") {         
        alert('Please enter a todo');
        return;
    }

    const newTodo = {
        id: Date.now(),
        text: text
    };

    todos.push(newTodo);
    inpuEl.value = "";
    displayTodos();
});


function displayTodos() {
    listContainer.innerHTML = "";

    todos.forEach(function (todo) {
        const row = document.createElement('div');
        row.className = "flex justify-between items-center bg-white p-3 mt-2 rounded shadow";

        const textEl = document.createElement('p');
        textEl.textContent = todo.text;  

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "bg-red-500 text-white px-3 py-1 rounded";

        deleteBtn.addEventListener("click", function () {
            deleteTodo(todo.id);
        });

        row.appendChild(textEl);
        row.appendChild(deleteBtn);

        listContainer.appendChild(row);
    });
}


function deleteTodo(id) {
    todos = todos.filter(function (item) {
        return item.id !== id;
    });

    displayTodos();
}

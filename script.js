let input = document.getElementById("todo-input");
let addBtn = document.getElementById("add-btn");
let updateBtn = document.getElementById("update-btn");
let list = document.getElementById("todo-list");

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodos() {
  let stored = localStorage.getItem("todos");
  if (stored) {
    todos = JSON.parse(stored);
  }
  renderTodos();
}

function renderTodos() {
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    let li = document.createElement("li");

    let text = document.createElement("span");
    text.textContent = todo;

    let editBtn = document.createElement("button");
    editBtn.textContent = "✏️";

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";

    editBtn.addEventListener("click", function () {
      input.value = todo;
      editIndex = index;
      addBtn.disabled = true;
      updateBtn.disabled = false;
    });

    deleteBtn.addEventListener("click", function () {
      todos.splice(index, 1);
      saveTodos();
      renderTodos();
    });

    li.appendChild(text);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

addBtn.addEventListener("click", function () {
  let value = input.value.trim();
  if (value === "") return;

  todos.push(value);
  saveTodos();
  renderTodos();
  input.value = "";
});

updateBtn.addEventListener("click", function () {
  if (editIndex === null) return;

  todos[editIndex] = input.value.trim();
  editIndex = null;
  addBtn.disabled = false;
  updateBtn.disabled = true;
  input.value = "";

  saveTodos();
  renderTodos();
});

loadTodos();

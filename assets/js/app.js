const cl = console.log;

const form = document.getElementById("form");
const todoList = document.getElementById("todoList");
const taskName = document.getElementById("taskName");
const category = document.getElementById("category");
const submitBtn = document.getElementById("submitBtn");
const updateBtn = document.getElementById("updateBtn");

const todoArr = [
  {
    id: "1",
    taskName: "Learn JavaScript",
    category: "Study",
  },
  {
    id: "2",
    taskName: "Complete CRUD Project",
    category: "Practice",
  },
  {
    id: "3",
    taskName: "Learn Angular",
    category: "Study",
  },
  {
    id: "4",
    taskName: "Create Portfolio",
    category: "Project",
  },
];

// Functions

// showONUI

function showOnUI(arr) {
  let result = "";

  arr.forEach((ele) => {
    result += `
        <li class="list-group-item" id="${ele.id}">
                                <h5>${ele.taskName}</h5>
                                <p>${ele.category}</p>

                                <div class="todo-actions">
                                    <i onclick = "editTodo(this)" class="fa-solid fa-pen-to-square text-primary fa-2x "></i>
                                    <i onclick = "removeTodo(this)" class="fa-solid fa-trash-can text-danger fa-2x "></i>
                                </div>
                            </li>`;
  });
  todoList.innerHTML = result;
}

// Create li

function createLi(newTodo) {
  let li = document.createElement("li");

  li.id = newTodo.id;

  li.className = `list-group-item`;

  li.innerHTML = `
                                <h5>${newTodo.taskName}</h5>
                                <p>${newTodo.category}</p>

                                <div class="todo-actions">
                                    <i onclick = "editTodo(this)" class="fa-solid fa-pen-to-square text-primary fa-2x "></i>
                                    <i onclick = "removeTodo(this)" class="fa-solid fa-trash-can text-danger fa-2x "></i>
                                </div>`;
  todoList.append(li);
}

// Edit todo

function editTodo(ele) {
  let editId = ele.closest("li").id;

  let editObj = todoArr.find((ele) => ele.id === editId);

  if (!editObj) return;

  taskName.value = editObj.taskName;
  category.value = editObj.category;

  submitBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");
  updateBtn.setAttribute("data-edit-id", editId);
}

// Update Todo

function onUpdateClick(event) {
  let updateId = event.target.dataset.editId;

  if (!taskName.value.trim() || !category.value.trim()) return;

  let updatedTodo = {
    id: updateId,
    taskName: taskName.value.trim(),
    category: category.value.trim(),
  };

  let getIndex = todoArr.findIndex((ele) => ele.id === updateId);
  if (getIndex === -1) return;
  updateBtn.removeAttribute("data-edit-id");

  todoArr[getIndex] = updatedTodo;

  Swal.fire({
    title: "Todo Updated!",
    text: "Your todo has been updated successfully.",
    icon: "success",
    timer: 1500,
  });

  document.getElementById(updateId).querySelector("h5").innerText =
    updatedTodo.taskName;
  document.getElementById(updateId).querySelector("p").innerText =
    updatedTodo.category;

  updateBtn.classList.add("d-none");
  submitBtn.classList.remove("d-none");

  form.reset();
}

// Remove Todo

function removeTodo(ele) {
  let removeId = ele.closest("li").id;

  let getConfirmed = confirm("Are you sure, You want to Delete this Todo?");

  if (getConfirmed) {
    let getIndex = todoArr.findIndex((ele) => ele.id === removeId);

    if (getIndex === -1) return;

    todoArr.splice(getIndex, 1);

    Swal.fire({
      title: "Todo Deleted!",
      text: "Your todo has been deleted successfully.",
      icon: "success",
      timer: 1500,
    });

    ele.closest("li").remove();
  }
}

showOnUI(todoArr);
function onTodoAdd(event) {
  event.preventDefault();

  if (!taskName.value.trim() || !category.value.trim()) return;

  let newTodo = {
    id: crypto.randomUUID(),
    taskName: taskName.value.trim(),
    category: category.value.trim(),
  };

  todoArr.push(newTodo);
  Swal.fire({
    title: "Todo Added!",
    text: "Your todo has been added successfully.",
    icon: "success",
    timer: 1500,
    showConfirmButton: false,
  });

  createLi(newTodo);

  form.reset();
}
form.addEventListener("submit", onTodoAdd);
updateBtn.addEventListener("click", onUpdateClick);

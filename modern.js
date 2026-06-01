const addTaskBtn = document.getElementById("add-task-btn");
const modal = document.getElementById("task-modal");

const closeModalBtn = document.getElementById("close-modal");
const saveTaskBtn = document.getElementById("save-task");

const taskList = document.getElementById("task-list");

const taskCount = document.getElementById("task-count");

const emptyState = document.getElementById("empty-state");

const searchInput = document.getElementById("search-input");

const filterButtons = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

/* OPEN MODAL */

addTaskBtn.addEventListener("click", () => {
  modal.classList.remove("hidden");
});

/* CLOSE MODAL */

closeModalBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

/* SAVE TASK */

saveTaskBtn.addEventListener("click", () => {

  const title = document.getElementById("task-title").value.trim();

  const desc = document.getElementById("task-desc").value.trim();

  const date = document.getElementById("task-date").value;

  const tags = document
    .getElementById("task-tags")
    .value
    .split(",");

  if(title === ""){
    alert("Please enter task title");
    return;
  }

  const task = {
    id: Date.now(),

    title,
    desc,
    date,
    tags,

    completed:false
  };

  tasks.push(task);

  saveToLocalStorage();

  renderTasks();

  clearInputs();

  modal.classList.add("hidden");
});

/* RENDER TASKS */

function renderTasks(){

  taskList.innerHTML = "";

  let filteredTasks = tasks;

  /* FILTER */

  if(currentFilter === "active"){
    filteredTasks = tasks.filter(task => !task.completed);
  }

  if(currentFilter === "done"){
    filteredTasks = tasks.filter(task => task.completed);
  }

  /* SEARCH */

  const searchText = searchInput.value.toLowerCase();

  filteredTasks = filteredTasks.filter(task =>
    task.title.toLowerCase().includes(searchText)
  );

  /* EMPTY STATE */

  if(filteredTasks.length === 0){

    taskList.innerHTML = `
      <div class="empty-state">
        No tasks found ✨
      </div>
    `;

    taskCount.innerText = 0;

    return;
  }

  /* CREATE TASKS */

  filteredTasks.forEach(task => {

    const card = document.createElement("div");

    card.classList.add("task-card");

    if(task.completed){
      card.classList.add("completed");
    }

    card.innerHTML = `
      <div class="tags">
        ${task.tags.map(tag =>
          `<span>${tag}</span>`
        ).join("")}
      </div>

      <h3>${task.title}</h3>

      <p>${task.desc}</p>

      <div class="task-footer">

        <span class="date">${task.date}</span>

        <div class="action-buttons">

          <button class="complete-btn">
            ✔
          </button>

          <button class="delete-btn">
            🗑
          </button>

        </div>

      </div>
    `;

    /* COMPLETE */

    const completeBtn =
      card.querySelector(".complete-btn");

    completeBtn.addEventListener("click", () => {

      task.completed = !task.completed;

      saveToLocalStorage();

      renderTasks();
    });

    /* DELETE */

    const deleteBtn =
      card.querySelector(".delete-btn");

    deleteBtn.addEventListener("click", () => {

      tasks = tasks.filter(t => t.id !== task.id);

      saveToLocalStorage();

      renderTasks();
    });

    taskList.appendChild(card);
  });

  taskCount.innerText =
    tasks.filter(task => !task.completed).length;
}

/* SAVE LOCAL STORAGE */

function saveToLocalStorage(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* CLEAR INPUTS */

function clearInputs(){

  document.getElementById("task-title").value = "";

  document.getElementById("task-desc").value = "";

  document.getElementById("task-date").value = "";

  document.getElementById("task-tags").value = "";
}

/* SEARCH */

searchInput.addEventListener("input", renderTasks);

/* FILTER BUTTONS */

filterButtons.forEach(button => {

  button.addEventListener("click", () => {

    filterButtons.forEach(btn =>
      btn.classList.remove("active")
    );

    button.classList.add("active");

    currentFilter =
      button.dataset.filter;

    renderTasks();
  });
});

/* INITIAL RENDER */

renderTasks();

/* WELCOME SCREEN */

const welcomeScreen =
document.getElementById("welcome-screen");

setTimeout(() => {

  welcomeScreen.style.opacity = "0";

  setTimeout(() => {

    welcomeScreen.style.display = "none";

  }, 1000);

}, 2000);

const settingsBtn =
document.getElementById("settings-btn");

const tasklist=document.getElementById("task-list");

settingsBtn.addEventListener("click", () => {

  const confirmDelete =
  confirm("Do you want to clear all tasks?");

  if(confirmDelete){

    taskList.innerHTML = "";

    localStorage.removeItem("tasks");

    updateTaskCount();

  }

});
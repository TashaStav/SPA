const root = document.getElementById('root');

const state = {
    tasks: JSON.parse(localStorage.getItem('tasks')) || []
};

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(state.tasks));
}

const render = () => {
    const route = location.pathname;
    if (route === '/' || route === '/index.html'){
        renderAllTasks();
    }
    if (route === '/add'){
        renderAddTasks();
    }
    if (route === '/done'){
        renderDoneTasks();
    } 
}

function renderAllTasks(){
    root.innerHTML = `<h1>Список задач</h1>`;

    const activeTasks = state.tasks.filter(task => {
        return !task.completed;
    });

    if (activeTasks.length === 0){
    root.innerHTML +=`<p>Список задач пуст</p>`
    } else {
        activeTasks.forEach(task => {
            root.innerHTML += `<div class="task">`;
            if (task.completed) {
                root.innerHTML += `<span class="completed"> ${task.text} </span>`;
            } else {
                root.innerHTML += `<span> ${task.text} </span>`;
            }

            if (!task.completed) {
                root.innerHTML += `<button onclick="completeTask(${task.id})"> Закрыть </button>`;
            }

            root.innerHTML += `</div>`;
            
        });
    }
}

function completeTask(id) {
    state.tasks.forEach(task => {
        if (task.id === id) {
            task.completed = true;
        }
    });
    saveTasks();
    render();
}
function renderAddTasks() {
    root.innerHTML = `
    <h1>Добавить задачу</h1>
    <input type="text" id="taskInput">
    <button onclick="addTask()">Добавить</button>
`;
}

function addTask() {
    const input = document.getElementById('taskInput');
    const task = {
    id: Date.now(),
    text: input.value,
    completed: false
  };
  
  state.tasks.push(task);
  saveTasks();
  history.pushState(null, '', '/');
  render();
}


function renderDoneTasks() {
    root.innerHTML = `<h1>Закрытые задачи</h1>`;
    const completedTasks = state.tasks.filter(task => {
        return task.completed;
    });
    if (completedTasks.length === 0) {
        root.innerHTML += `<p>Закрытых задач нет</p>`;
    } else {
        completedTasks.forEach(task => {
            root.innerHTML += `
            <div class="task">
            <span class="completed">
            ${task.text}
          </span>
        </div>
      `;
    });
  }
}

window.addEventListener('load', () => {
    render();
});

window.addEventListener('popstate', () => { 
    render(); 
});

window.addEventListener('click', (event) => {
    if (!event.target.matches('a')) return;

    event.preventDefault();

    const url = event.target.getAttribute('href');

    history.pushState(null, '', url);
    render();
})
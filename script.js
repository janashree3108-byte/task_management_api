// Grab DOM elements safely
const taskForm = document.getElementById('task-form');
const taskTitle = document.getElementById('task-title');
const taskPriority = document.getElementById('task-priority');
const taskGrid = document.getElementById('task-grid');
const taskCounter = document.getElementById('task-counter');

let taskList = [];

function appendTaskCard(e) {
  e.preventDefault();

  // Null check to prevent "Cannot read properties of null (reading 'value')"
  if (!taskTitle || !taskPriority) {
    console.error("Form input fields missing from HTML structure.");
    return;
  }

  const task = {
    id: Date.now(),
    title: taskTitle.value.trim(),
    priority: taskPriority.value,
    completed: false
  };

  taskList.push(task);
  renderTaskGrid();
  taskForm.reset();
}

// These functions need to be globally accessible for the onclick attributes
window.toggleTaskState = function(id) {
  taskList = taskList.map(task => {
    if (task.id === id) task.completed = !task.completed;
    return task;
  });
  renderTaskGrid();
}

window.removeTaskCard = function(id) {
  taskList = taskList.filter(task => task.id !== id);
  renderTaskGrid();
}

function renderTaskGrid() {
  if (!taskGrid || !taskCounter) return;
  
  taskGrid.innerHTML = '';
  taskCounter.innerText = 'Total Items: ${taskList.length}';

  if (taskList.length === 0) {
    taskGrid.innerHTML = <p style="text-align: center; color: #94a3b8; font-size: 14px; padding: 20px;">No registered tasks found.</p>;
    return;
  }

  taskList.forEach(task => {
    const card = document.createElement('div');
    card.innerHTML = `
      <div class="task-details">
        <h4>${task.title}</h4>
        <span>Priority: ${task.priority}</span>
      </div>
      <div class="task-actions">
        <button class="action-btn check" onclick="toggleTaskState(${task.id})">✔️</button>
        <button class="action-btn trash" onclick="removeTaskCard(${task.id})">🗑️</button>
      </div>
    `;

    taskGrid.appendChild(card);
  });
}

if (taskForm) {
  taskForm.addEventListener('submit', appendTaskCard);
}

// Run initial placeholder layout setup
renderTaskGrid();
function addTask() {
  const taskInput = document.getElementById('taskInput');
  const taskText = taskInput.value.trim();

  if (taskText === '') return;

  const taskList = document.getElementById('taskList');

  const li = document.createElement('li');
  li.innerHTML = `
    <span>${taskText}</span>
    <div class="task-buttons">
      <button class="postpone" onclick="postponeTask(this)">Posponer</button>
      <button class="delete" onclick="deleteTask(this)">Eliminar</button>
    </div>
  `;

  taskList.appendChild(li);
  taskInput.value = '';
}

function deleteTask(button) {
  const li = button.closest('li');
  li.remove();
}

function postponeTask(button) {
  const li = button.closest('li');
  const taskText = li.querySelector('span').textContent;
  const newTask = prompt('Nueva descripción para la tarea:', taskText);

  if (newTask !== null && newTask.trim() !== '') {
    li.querySelector('span').textContent = newTask.trim();
  }
}

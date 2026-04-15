document.addEventListener('DOMContentLoaded', () => {
  const taskForm = document.getElementById('task-form');
  const taskInput = document.getElementById('task-input');
  const taskList = document.getElementById('task-list');

  // Fetch and display tasks
  const fetchTasks = async () => {
    const res = await fetch('/api/tasks');
    const tasks = await res.json();
    taskList.innerHTML = '';
    tasks.forEach(task => {
      const li = document.createElement('li');
      
      const div = document.createElement('div');
      
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = task.completed;
      checkbox.onchange = () => toggleTask(task._id, checkbox.checked);
      
      const span = document.createElement('span');
      span.textContent = task.title;
      if (task.completed) span.classList.add('completed');
      
      div.appendChild(checkbox);
      div.appendChild(span);
      
      const btn = document.createElement('button');
      btn.textContent = 'Delete';
      btn.className = 'delete-btn';
      btn.onclick = () => deleteTask(task._id);
      
      li.appendChild(div);
      li.appendChild(btn);
      taskList.appendChild(li);
    });
  };

  // Add a new task
  taskForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = taskInput.value.trim();
    if (!title) return;

    await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title })
    });
    taskInput.value = '';
    fetchTasks();
  });

  // Toggle task completion status
  const toggleTask = async (id, completed) => {
    await fetch(`/api/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed })
    });
    fetchTasks();
  };

  // Delete a task
  const deleteTask = async (id) => {
    await fetch(`/api/tasks/${id}`, {
      method: 'DELETE'
    });
    fetchTasks();
  };

  fetchTasks();
});

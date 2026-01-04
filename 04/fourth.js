const taskForm = document.querySelector('form');
const taskInput = document.getElementById('task');
const taskList = document.getElementById('alltask');

taskForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const taskValue = taskInput.value;
    const taskDiv = document.createElement('div');
    taskDiv.classList.add('task-item');

    taskDiv.innerHTML = `
        <span class="task-text">${taskValue}</span>
        <div>
            <button class="done-btn">Done</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;

    taskList.appendChild(taskDiv);
    taskInput.value = '';

    // Logic for Buttons
    const doneBtn = taskDiv.querySelector('.done-btn');
    const deleteBtn = taskDiv.querySelector('.delete-btn');
    const taskText = taskDiv.querySelector('.task-text');

    doneBtn.addEventListener('click', () => {
        taskDiv.classList.toggle('completed');
        doneBtn.innerText = taskDiv.classList.contains('completed') ? 'Undo' : 'Done';
    });

    deleteBtn.addEventListener('click', () => {
        // Simple exit animation before removing
        taskDiv.style.opacity = '0';
        taskDiv.style.transform = 'translateX(20px)';
        taskDiv.style.transition = '0.3s';
        setTimeout(() => taskDiv.remove(), 300);
    });
});
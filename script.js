document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');
    const emptyImage = document.querySelector('.empty-image');
    const todosContainer = document.querySelector('.todoscontainer');

const toggleEmptyState = () => {
    if (taskList.children.length === 0) {
        emptyImage.style.display = 'block';
        emptyImage.classList.remove('small');
    } else {
        emptyImage.style.display = 'block';
        emptyImage.classList.add('small');
    }
    todosContainer.style.width = taskList.children.length > 0 ? '100%' : '50%';
};
        /* JUST IN CASE I NEED IT!!!! emptyImage.style.display = taskList.children.length === 0 ? 'block' : 'none';*/
        
        /*emptyImage.classList.toggle('small', taskList.children.length > 0);*/


    const addTask = (event) => {
        event.preventDefault();
        const taskText = taskInput.value.trim();
        if(!taskText) {
            return;
        };

        const li = document.createElement('li');
        li.innerHTML = `
        <input type="checkbox" class="checkbox">
        <span>${taskText}</span>
        <div class="task-buttons">
            <button class="edit-btn"><i class="fa-solid fa-pen"></i></button>
            <button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
        </div>
        `;
        
        /*li.textContent = taskText;*/
        
        
        taskList.appendChild(li);
        taskInput.value = '';
        toggleEmptyState();
    };
    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') {
            addTask(e);
        };
    });
});
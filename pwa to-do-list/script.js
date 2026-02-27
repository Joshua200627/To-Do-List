const tasklist = document.getElementById('TaskList');

function addTask() {
    const input = document.getElementById('TaskInput');
    const task = input.value; 

    if (task) {
        const li = document.createElement('li');
        li.textContent = task;
        li.onclick = () => li.remove();
        tasklist.appendChild(li);
        input.value = "";
    }
}
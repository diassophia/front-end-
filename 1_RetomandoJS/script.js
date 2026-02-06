// Buscando elementos com DOM
// entrada de Tarefa
const taskInput = document.getElementById('taskInput');
// botão de adicionar tarefa
const addTaskBtn = document.getElementById('addTaskBtn');
// lista de tarefas
const taskList = document.getElementById('taskList');

console.log(taskInput, addTaskBtn, taskList);

//essa variavel vai armazenar todas as tarefas
let tasks = [];

// Adicionando com o push (empurrar)
tasks.push('Estudando JS');
console.log(tasks);

//  COMENTAR: CTRL + K + C
//  DESCOMENTAR: CTRL + K + U

// Ler o valor do Input(ENTRADA da tarefa)
addTaskBtn.addEventListener('click', () => {
    //forma01
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        alert('Digite uma tarefa!');
        return;
    }

    tasks.push(taskText);

    // Chamar o Render(ver) das tarefas
    taskInput.value = '';
    renderTasks();
});

// Função para aparecer as tarefas na tela
function renderTasks() {
    // lista de tarefa vazia
    taskList.innerHTML = '';

    tasks.forEach((task,index) => {
        const li = document.createElement('li');
        li.textContent = task;

        // Criando o botão para excluir a tarefa com JS
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Excluir';

        deleteBtn.addEventListener('click', () => {
            removeTask(index);
        });

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

function removeTask(index){
    // vai no array(lista de tarefas) e remove a tarefa
    tasks.splice(index, 1);
    // depois mostra a lista, mas
    // sem a tarefa que foi removida
    renderTasks();
}
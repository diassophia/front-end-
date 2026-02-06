(function(){
// ================================
// BUSCANDO ELEMENTOS DO DOM
// ================================

// entrada de tarefa
const taskInput = document.getElementById('taskInput');

// botão de adicionar tarefa
const addTaskBtn = document.getElementById('addTaskBtn');

// lista de tarefas
const taskList = document.getElementById('taskList');

console.log(taskInput, addTaskBtn, taskList);

// essa variável vai armazenar todas as tarefas
let tasks = [];

// ================================
// LOCAL STORAGE
// ================================

// Função para SALVAR as tarefas no navegador
function saveTasks() {
    // Converte o array em texto (JSON)
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Função para CARREGAR as tarefas salvas
function loadTasks() {
    // Busca as tarefas salvas
    const storedTasks = localStorage.getItem('tasks');

    // Se existir algo salvo, tenta converter de JSON com segurança
    if (storedTasks) {
        try {
            tasks = JSON.parse(storedTasks);
        } catch (e) {
            console.warn('Não foi possível fazer parse de tasks no localStorage:', e);
            tasks = [];
        }
    }
}

// Carrega as tarefas assim que a página abre
loadTasks();

// ================================
// Compatibilidade: caso o usuário tenha tarefas salvas
// no formato antigo (strings), converte para o novo formato
// ================================
function normalizeTasks() {
    let changed = false;
    tasks = tasks.map(item => {
        if (typeof item === 'string') {
            changed = true;
            return { text: item, completed: false };
        }
        // se já for objeto, garante propriedades
        return { text: item.text ?? '', completed: !!item.completed };
    });
    if (changed) saveTasks();
}

// Normaliza e renderiza uma vez
normalizeTasks();
renderTasks();

// ================================
// EVENTO DE CLIQUE (ADICIONAR)
// ================================

// Ler o valor do input (ENTRADA da tarefa)
addTaskBtn.addEventListener('click', () => {

    // Remove espaços extras antes/depois do texto
    const taskText = taskInput.value.trim();

    // Validação: não permitir tarefa vazia
    if (taskText === '') {
        alert('Digite uma tarefa!');
        return;
    }

    // Adiciona a tarefa no array como objeto (com estado de conclusão)
    tasks.push({ text: taskText, completed: false });

    // Salva no LocalStorage
    saveTasks();

    // Limpa o input
    taskInput.value = '';

    // Atualiza a lista na tela
    renderTasks();
});

// ================================
// FUNÇÃO DE RENDERIZAÇÃO
// ================================

// Função para mostrar as tarefas na tela
function renderTasks() {

    // Limpa a lista antes de renderizar
    taskList.innerHTML = '';

    // Percorre o array de tarefas
    tasks.forEach((task, index) => {

        const li = document.createElement('li');

        const textSpan = document.createElement('span');
        textSpan.textContent = task.text;

        // Aplica a classe visual se estiver concluída
        if (task.completed) {
            li.classList.add('completed');
        }

        // Botão Concluir / Desmarcar
        const finishBtn = document.createElement('button');
        finishBtn.textContent = task.completed ? 'Desmarcar' : 'Concluir';
        finishBtn.addEventListener('click', () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
        });

        // Botão para excluir a tarefa
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Excluir';
        deleteBtn.addEventListener('click', () => {
            removeTask(index);
        });

        li.appendChild(textSpan);
        li.appendChild(finishBtn);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

// ================================
// REMOVER TAREFA
// ================================

function removeTask(index) {

    // Remove a tarefa do array
    tasks.splice(index, 1);

    // Atualiza o LocalStorage
    saveTasks();

    // Atualiza a tela
    renderTasks();
}


// ================================
// Compatibilidade: caso o usuário tenha tarefas salvas
// no formato antigo (strings), converte para o novo formato
// ================================
// (normalizeTasks e render já foram executadas acima)

})();
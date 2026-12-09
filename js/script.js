// ==========================================
// SELEÇÃO DOS ELEMENTOS
// ==========================================

const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");

const todoList = document.querySelector("#todo-list");

const editForm = document.querySelector("#edit-form");
const editInput = document.querySelector("#edit-input");

const editPriority = document.querySelector("#edit-priority");
const editCategory = document.querySelector("#edit-category");
const editDate = document.querySelector("#edit-date");

const cancelEditBtn =
    document.querySelector("#cancel-edit-btn");

const searchInput =
    document.querySelector("#search-input");

const eraseBtn =
    document.querySelector("#erase-button");

const filterSelect =
    document.querySelector("#filter-select");

const priorityFilter =
    document.querySelector("#priority-filter");

const categoryFilter =
    document.querySelector("#category-filter");

const sortSelect =
    document.querySelector("#sort-select");

const themeToggle =
    document.querySelector("#theme-toggle");

const prioritySelect =
    document.querySelector("#priority-select");

const categorySelect =
    document.querySelector("#category-select");

const dateInput =
    document.querySelector("#date-input");

const totalTodos =
    document.querySelector("#total-todos");

const completedTodos =
    document.querySelector("#completed-todos");

const pendingTodos =
    document.querySelector("#pending-todos");

const overdueTodos =
    document.querySelector("#overdue-todos");

const progressPercent =
    document.querySelector("#progress-percent");

const progressFill =
    document.querySelector("#progress-fill");

const progressText =
    document.querySelector("#progress-text");

const taskCounter =
    document.querySelector("#task-counter");

const emptyState =
    document.querySelector("#empty-state");

const toast =
    document.querySelector("#toast");

const toastMessage =
    document.querySelector("#toast-message");


// ==========================================
// CONFIGURAÇÕES
// ==========================================

const STORAGE_KEY = "todos";

let editingTodoId = null;


// ==========================================
// ÍCONES
// ==========================================

const priorityIcons = {

    high: "fa-flag",

    medium: "fa-flag",

    low: "fa-flag"

};


const categoryIcons = {

    programacao: "fa-code",

    faculdade: "fa-graduation-cap",

    trabalho: "fa-briefcase",

    pessoal: "fa-house"

};


// ==========================================
// LOCAL STORAGE
// ==========================================

function getTodosLocalStorage() {

    const todos =
        localStorage.getItem(
            STORAGE_KEY
        );


    if (!todos) {

        return [];

    }


    return JSON.parse(todos);

}


function saveTodosLocalStorage(todos) {

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(todos)

    );

}


// ==========================================
// TOAST
// ==========================================

function showToast(message) {

    toastMessage.textContent =
        message;


    toast.classList.add(
        "show"
    );


    setTimeout(() => {

        toast.classList.remove(
            "show"
        );

    }, 2500);

}


// ==========================================
// DATAS
// ==========================================

function formatDate(date) {

    if (!date) {

        return "";

    }


    const [
        year,
        month,
        day
    ] = date.split("-");


    return `${day}/${month}/${year}`;

}


function getToday() {

    const today =
        new Date();


    const year =
        today.getFullYear();


    const month =
        String(
            today.getMonth() + 1
        ).padStart(2, "0");


    const day =
        String(
            today.getDate()
        ).padStart(2, "0");


    return `${year}-${month}-${day}`;

}


function getDateStatus(date) {

    if (!date) {

        return "";

    }


    const today =
        getToday();


    if (date < today) {

        return "overdue";

    }


    if (date === today) {

        return "today";

    }


    return "";

}


// ==========================================
// TEXTOS
// ==========================================

function getPriorityLabel(priority) {

    const priorities = {

        high: "Alta",

        medium: "Média",

        low: "Baixa"

    };


    return (
        priorities[priority] ||
        "Média"
    );

}


function getCategoryLabel(category) {

    const categories = {

        programacao: "Programação",

        faculdade: "Faculdade",

        trabalho: "Trabalho",

        pessoal: "Pessoal"

    };


    return (
        categories[category] ||
        "Pessoal"
    );

}


// ==========================================
// CRIAR ELEMENTO DA TAREFA
// ==========================================

function createTodoElement(todo) {

    const todoElement =
        document.createElement(
            "article"
        );


    todoElement.classList.add(

        "todo",

        `priority-${todo.priority}`

    );


    if (todo.done) {

        todoElement.classList.add(
            "done"
        );

    }


    const dateStatus =
        getDateStatus(
            todo.dueDate
        );


    if (dateStatus) {

        todoElement.classList.add(
            dateStatus
        );

    }


    todoElement.dataset.id =
        todo.id;


    // ======================================
    // CABEÇALHO
    // ======================================

    const todoHeader =
        document.createElement(
            "div"
        );


    todoHeader.classList.add(
        "todo-header"
    );


    const checkButton =
        document.createElement(
            "button"
        );


    checkButton.classList.add(
        "finish-todo"
    );


    checkButton.type =
        "button";


    checkButton.title =
        todo.done
            ? "Marcar como pendente"
            : "Concluir tarefa";


    checkButton.innerHTML =
        todo.done

            ? `
                <i class="fa-solid fa-check"></i>
            `

            : `
                <i class="fa-regular fa-circle"></i>
            `;


    const title =
        document.createElement(
            "h3"
        );


    title.textContent =
        todo.text;


    todoHeader.appendChild(
        checkButton
    );


    todoHeader.appendChild(
        title
    );


    // ======================================
    // METADADOS
    // ======================================

    const metadata =
        document.createElement(
            "div"
        );


    metadata.classList.add(
        "todo-metadata"
    );


    // ======================================
    // PRIORIDADE
    // ======================================

    const priorityBadge =
        document.createElement(
            "span"
        );


    priorityBadge.classList.add(

        "badge",

        `badge-${todo.priority}`

    );


    priorityBadge.innerHTML = `

        <i class="fa-solid ${priorityIcons[todo.priority]}"></i>

        ${getPriorityLabel(todo.priority)}

    `;


    // ======================================
    // CATEGORIA
    // ======================================

    const categoryBadge =
        document.createElement(
            "span"
        );


    categoryBadge.classList.add(
        "badge"
    );


    categoryBadge.innerHTML = `

        <i class="fa-solid ${categoryIcons[todo.category]}"></i>

        ${getCategoryLabel(todo.category)}

    `;


    metadata.appendChild(
        priorityBadge
    );


    metadata.appendChild(
        categoryBadge
    );


    // ======================================
    // DATA
    // ======================================

    if (todo.dueDate) {

        const dateBadge =
            document.createElement(
                "span"
            );


        dateBadge.classList.add(

            "badge",

            "date-badge"

        );


        let dateText =
            formatDate(
                todo.dueDate
            );


        if (
            dateStatus ===
            "overdue"
        ) {

            dateText =
                `Atrasada • ${dateText}`;

        }

        else if (
            dateStatus ===
            "today"
        ) {

            dateText =
                `Hoje • ${dateText}`;

        }


        dateBadge.innerHTML = `

            <i class="fa-regular fa-calendar"></i>

            ${dateText}

        `;


        metadata.appendChild(
            dateBadge
        );

    }


    // ======================================
    // AÇÕES
    // ======================================

    const actions =
        document.createElement(
            "div"
        );


    actions.classList.add(
        "todo-actions"
    );


    // EDITAR

    const editButton =
        document.createElement(
            "button"
        );


    editButton.classList.add(
        "edit-todo"
    );


    editButton.type =
        "button";


    editButton.title =
        "Editar tarefa";


    editButton.innerHTML = `

        <i class="fa-solid fa-pen"></i>

    `;


    // EXCLUIR

    const deleteButton =
        document.createElement(
            "button"
        );


    deleteButton.classList.add(
        "remove-todo"
    );


    deleteButton.type =
        "button";


    deleteButton.title =
        "Excluir tarefa";


    deleteButton.innerHTML = `

        <i class="fa-solid fa-trash"></i>

    `;


    actions.appendChild(
        editButton
    );


    actions.appendChild(
        deleteButton
    );


    // ======================================
    // MONTAGEM
    // ======================================

    todoElement.appendChild(
        todoHeader
    );


    todoElement.appendChild(
        metadata
    );


    todoElement.appendChild(
        actions
    );


    return todoElement;

}


// ==========================================
// RENDERIZAR TODAS AS TAREFAS
// ==========================================

function renderTodos(
    todos = null
) {

    const tasks =
        todos ||
        getTodosLocalStorage();


    todoList.innerHTML = "";


    tasks.forEach(todo => {

        const todoElement =
            createTodoElement(
                todo
            );


        todoList.appendChild(
            todoElement
        );

    });


    updateDashboard();

    updateTaskCounter(
        tasks
    );

    updateEmptyState();

}


// ==========================================
// ADICIONAR TAREFA
// ==========================================

function saveTodo(text) {

    const todos =
        getTodosLocalStorage();


    const newTodo = {

        id:
            crypto.randomUUID(),

        text:
            text.trim(),

        done:
            false,

        priority:
            prioritySelect.value,

        category:
            categorySelect.value,

        dueDate:
            dateInput.value,

        createdAt:
            new Date().toISOString()

    };


    todos.push(
        newTodo
    );


    saveTodosLocalStorage(
        todos
    );


    renderTodos();


    todoForm.reset();


    showToast(
        "Tarefa adicionada com sucesso!"
    );

}


// ==========================================
// EXCLUIR TAREFA
// ==========================================

function removeTodo(id) {

    const todos =
        getTodosLocalStorage();


    const filteredTodos =
        todos.filter(
            todo =>
                todo.id !== id
        );


    saveTodosLocalStorage(
        filteredTodos
    );


    renderTodos();


    showToast(
        "Tarefa excluída."
    );

}


// ==========================================
// ALTERAR STATUS
// ==========================================

function toggleTodoStatus(id) {

    const todos =
        getTodosLocalStorage();


    todos.forEach(todo => {

        if (
            todo.id === id
        ) {

            todo.done =
                !todo.done;

        }

    });


    saveTodosLocalStorage(
        todos
    );


    renderTodos();


    const todo =
        todos.find(
            todo =>
                todo.id === id
        );


    if (todo.done) {

        showToast(
            "Tarefa concluída com sucesso!"
        );

    }

    else {

        showToast(
            "Tarefa marcada como pendente."
        );

    }

}


// ==========================================
// EDITAR TAREFA
// ==========================================

function updateTodo(

    id,

    text,

    priority,

    category,

    dueDate

) {

    const todos =
        getTodosLocalStorage();


    todos.forEach(todo => {

        if (
            todo.id === id
        ) {

            todo.text =
                text.trim();

            todo.priority =
                priority;

            todo.category =
                category;

            todo.dueDate =
                dueDate;

        }

    });


    saveTodosLocalStorage(
        todos
    );


    renderTodos();


    showToast(
        "Tarefa atualizada com sucesso!"
    );

}


// ==========================================
// DASHBOARD
// ==========================================

function updateDashboard() {

    const todos =
        getTodosLocalStorage();


    const total =
        todos.length;


    const completed =
        todos.filter(
            todo =>
                todo.done
        ).length;


    const pending =
        total - completed;


    const today =
        getToday();


    const overdue =
        todos.filter(todo => {

            return (

                !todo.done &&

                todo.dueDate &&

                todo.dueDate < today

            );

        }).length;


    totalTodos.textContent =
        total;


    completedTodos.textContent =
        completed;


    pendingTodos.textContent =
        pending;


    overdueTodos.textContent =
        overdue;


    // ======================================
    // PRODUTIVIDADE
    // ======================================

    let percentage = 0;


    if (total > 0) {

        percentage =
            Math.round(

                (
                    completed /
                    total
                ) * 100

            );

    }


    progressPercent.textContent =
        `${percentage}%`;


    progressFill.style.width =
        `${percentage}%`;


    if (total === 0) {

        progressText.textContent =
            "Nenhuma tarefa criada ainda.";

    }

    else {

        progressText.textContent =

            `Você concluiu ${completed} de ${total} tarefas.`;

    }

}


// ==========================================
// CONTADOR
// ==========================================

function updateTaskCounter(
    todos
) {

    taskCounter.textContent =
        todos.length;

}


// ==========================================
// EMPTY STATE
// ==========================================

function updateEmptyState() {

    const hasTasks =
        todoList.children.length >
        0;


    emptyState.classList.toggle(

        "hide",

        hasTasks

    );

}


// ==========================================
// FILTROS
// ==========================================

function applyFilters() {

    let todos =
        getTodosLocalStorage();


    const search =
        searchInput.value
            .toLowerCase()
            .trim();


    const status =
        filterSelect.value;


    const priority =
        priorityFilter.value;


    const category =
        categoryFilter.value;


    // PESQUISA

    if (search) {

        todos =
            todos.filter(todo =>

                todo.text
                    .toLowerCase()
                    .includes(search)

            );

    }


    // STATUS

    if (
        status ===
        "done"
    ) {

        todos =
            todos.filter(
                todo =>
                    todo.done
            );

    }

    else if (
        status ===
        "todo"
    ) {

        todos =
            todos.filter(
                todo =>
                    !todo.done
            );

    }


    // PRIORIDADE

    if (
        priority !==
        "all"
    ) {

        todos =
            todos.filter(
                todo =>
                    todo.priority ===
                    priority
            );

    }


    // CATEGORIA

    if (
        category !==
        "all"
    ) {

        todos =
            todos.filter(
                todo =>
                    todo.category ===
                    category
            );

    }


    renderFilteredTodos(
        todos
    );

}


// ==========================================
// RENDERIZAR FILTRADOS
// ==========================================

function renderFilteredTodos(
    todos
) {

    todoList.innerHTML = "";


    todos.forEach(todo => {

        todoList.appendChild(

            createTodoElement(
                todo
            )

        );

    });


    sortRenderedTodos();


    updateTaskCounter(
        todos
    );


    updateEmptyState();

}


// ==========================================
// ORDENAÇÃO
// ==========================================

function sortRenderedTodos() {

    const todos =
        getTodosLocalStorage();


    const elements =
        [
            ...todoList.children
        ];


    const sort =
        sortSelect.value;


    elements.sort(
        (a, b) => {

            const todoA =
                todos.find(
                    todo =>
                        todo.id ===
                        a.dataset.id
                );


            const todoB =
                todos.find(
                    todo =>
                        todo.id ===
                        b.dataset.id
                );


            if (
                !todoA ||
                !todoB
            ) {

                return 0;

            }


            if (
                sort ===
                "newest"
            ) {

                return (

                    new Date(
                        todoB.createdAt
                    ) -

                    new Date(
                        todoA.createdAt
                    )

                );

            }


            if (
                sort ===
                "oldest"
            ) {

                return (

                    new Date(
                        todoA.createdAt
                    ) -

                    new Date(
                        todoB.createdAt
                    )

                );

            }


            if (
                sort ===
                "due"
            ) {

                if (
                    !todoA.dueDate
                ) {

                    return 1;

                }


                if (
                    !todoB.dueDate
                ) {

                    return -1;

                }


                return todoA.dueDate
                    .localeCompare(
                        todoB.dueDate
                    );

            }


            if (
                sort ===
                "priority"
            ) {

                const order = {

                    high: 1,

                    medium: 2,

                    low: 3

                };


                return (

                    order[
                        todoA.priority
                    ] -

                    order[
                        todoB.priority
                    ]

                );

            }


            return 0;

        }
    );


    elements.forEach(
        element => {

            todoList.appendChild(
                element
            );

        }
    );

}


// ==========================================
// ABRIR FORMULÁRIO DE EDIÇÃO
// ==========================================

function openEditForm(todo) {

    editingTodoId =
        todo.id;


    editInput.value =
        todo.text;


    editPriority.value =
        todo.priority;


    editCategory.value =
        todo.category;


    editDate.value =
        todo.dueDate ||
        "";


    todoForm.classList.add(
        "hide"
    );


    editForm.classList.remove(
        "hide"
    );


    editInput.focus();

}


// ==========================================
// FECHAR FORMULÁRIO
// ==========================================

function closeEditForm() {

    editingTodoId =
        null;


    editForm.reset();


    editForm.classList.add(
        "hide"
    );


    todoForm.classList.remove(
        "hide"
    );

}


// ==========================================
// EVENTO — ADICIONAR
// ==========================================

todoForm.addEventListener(

    "submit",

    event => {

        event.preventDefault();


        const text =
            todoInput.value.trim();


        if (!text) {

            showToast(
                "Digite uma tarefa."
            );


            todoInput.focus();


            return;

        }


        saveTodo(
            text
        );

    }

);


// ==========================================
// EVENTO — TAREFAS
// ==========================================

todoList.addEventListener(

    "click",

    event => {

        const todoElement =
            event.target.closest(
                ".todo"
            );


        if (!todoElement) {

            return;

        }


        const id =
            todoElement.dataset.id;


        // CONCLUIR

        if (
            event.target.closest(
                ".finish-todo"
            )
        ) {

            toggleTodoStatus(
                id
            );


            return;

        }


        // EXCLUIR

        if (
            event.target.closest(
                ".remove-todo"
            )
        ) {

            removeTodo(
                id
            );


            return;

        }


        // EDITAR

        if (
            event.target.closest(
                ".edit-todo"
            )
        ) {

            const todos =
                getTodosLocalStorage();


            const todo =
                todos.find(
                    todo =>
                        todo.id === id
                );


            if (todo) {

                openEditForm(
                    todo
                );

            }

        }

    }

);


// ==========================================
// EVENTO — EDITAR
// ==========================================

editForm.addEventListener(

    "submit",

    event => {

        event.preventDefault();


        const text =
            editInput.value.trim();


        if (!text) {

            showToast(
                "Digite um nome para a tarefa."
            );


            editInput.focus();


            return;

        }


        updateTodo(

            editingTodoId,

            text,

            editPriority.value,

            editCategory.value,

            editDate.value

        );


        closeEditForm();

    }

);


// ==========================================
// CANCELAR EDIÇÃO
// ==========================================

cancelEditBtn.addEventListener(

    "click",

    closeEditForm

);


// ==========================================
// PESQUISA
// ==========================================

searchInput.addEventListener(

    "input",

    applyFilters

);


// ==========================================
// LIMPAR PESQUISA
// ==========================================

eraseBtn.addEventListener(

    "click",

    () => {

        searchInput.value =
            "";


        applyFilters();


        searchInput.focus();

    }

);


// ==========================================
// FILTROS
// ==========================================

filterSelect.addEventListener(

    "change",

    applyFilters

);


priorityFilter.addEventListener(

    "change",

    applyFilters

);


categoryFilter.addEventListener(

    "change",

    applyFilters

);


sortSelect.addEventListener(

    "change",

    applyFilters

);


// ==========================================
// TEMA
// ==========================================

function loadTheme() {

    const theme =
        localStorage.getItem(
            "theme"
        );


    if (
        theme ===
        "light"
    ) {

        document.body.classList.add(
            "light-theme"
        );


        themeToggle.innerHTML = `

            <i class="fa-solid fa-sun"></i>

        `;

    }

}


themeToggle.addEventListener(

    "click",

    () => {

        document.body.classList.toggle(
            "light-theme"
        );


        const isLight =
            document.body.classList.contains(
                "light-theme"
            );


        localStorage.setItem(

            "theme",

            isLight
                ? "light"
                : "dark"

        );


        themeToggle.innerHTML =

            isLight

                ? `
                    <i class="fa-solid fa-sun"></i>
                `

                : `
                    <i class="fa-solid fa-moon"></i>
                `;

    }

);


// ==========================================
// INICIALIZAÇÃO
// ==========================================

loadTheme();

renderTodos();
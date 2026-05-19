// --- ESTADO Y SELECTORES ---
    let todos = JSON.parse(localStorage.getItem('smart_workspace_todos')) || [];
    
    const todoInput = document.getElementById('todoInput');
    const searchInput = document.getElementById('searchInput');
    const addBtn = document.getElementById('addBtn');
    const todoList = document.getElementById('todoList');
    const welcomeMessage = document.getElementById('welcomeMessage');
    const filterBtns = document.querySelectorAll('.filter-btn');

    // --- INICIALIZACIÓN ---
    document.addEventListener('DOMContentLoaded', () => {
        initWelcomeMessage();
        initSessionFiltersAndSearch();
        render();
    });

    // --- MANEJO DE SESIÓN (sessionStorage) ---
    function initWelcomeMessage() {
        let welcome = sessionStorage.getItem('session_welcome');
        if (!welcome) {
            const horas = new Date().getHours();
            let saludo = "¡Hola! Te deseamos un día productivo.";
            if (horas < 12) saludo = "¡Buen día! Café listo y manos a la obra.";
            else if (horas < 18) saludo = "¡Buenas tardes! Sigue con ese gran ritmo.";
            
            sessionStorage.setItem('session_welcome', saludo);
            welcome = saludo;
        }
        welcomeMessage.textContent = welcome;
    }

    function initSessionFiltersAndSearch() {
        const savedFilter = sessionStorage.getItem('session_filter') || 'all';
        filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === savedFilter);
        });

        const savedSearch = sessionStorage.getItem('session_search_text') || '';
        searchInput.value = savedSearch;
    }

    // --- OPERACIONES DE DATOS (localStorage) ---
    function saveTodos() {
        localStorage.setItem('smart_workspace_todos', JSON.stringify(todos));
    }

    function addTodo() {
        const text = todoInput.value.trim();
        if (!text) return;

        const newTodo = {
            id: Date.now().toString(),
            text: text,
            completed: false
        };

        todos.push(newTodo);
        saveTodos();
        todoInput.value = '';
        render();
    }

    function toggleTodo(id) {
        todos = todos.map(todo => 
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
        );
        saveTodos();
        render();
    }

    function deleteTodo(id) {
        todos = todos.filter(todo => todo.id !== id);
        saveTodos();
        render();
    }

    // --- RENDERIZADO DINÁMICO DEL DOM ---
    function render() {
        todoList.innerHTML = '';
        
        const currentFilter = sessionStorage.getItem('session_filter') || 'all';
        const searchText = (sessionStorage.getItem('session_search_text') || '').toLowerCase();

        const filteredTodos = todos.filter(todo => {
            const matchesFilter = 
                currentFilter === 'all' ||
                (currentFilter === 'pending' && !todo.completed) ||
                (currentFilter === 'completed' && todo.completed);
                
            const matchesSearch = todo.text.toLowerCase().includes(searchText);
            
            return matchesFilter && matchesSearch;
        });

        filteredTodos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;

            // Imprime el texto directamente sin llamar a ninguna función externa
            li.innerHTML = `
                <div class="todo-content">
                    <input type="checkbox" ${todo.completed ? 'checked' : ''}>
                    <span>${todo.text}</span>
                </div>
                <button class="delete-btn">Eliminar</button>
            `;

            li.querySelector('input').addEventListener('change', () => toggleTodo(todo.id));
            li.querySelector('.delete-btn').addEventListener('click', () => deleteTodo(todo.id));

            todoList.appendChild(li);
        });
    }

    // --- ESCUCHADORES DE EVENTOS ---
    addBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') addTodo(); });

    // Manejo de Filtros
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.currentTarget.classList.add('active');
            
            sessionStorage.setItem('session_filter', e.currentTarget.dataset.filter);
            render();
        });
    });

    // Manejo de Búsqueda
    searchInput.addEventListener('input', (e) => {
        sessionStorage.setItem('session_search_text', e.target.value);
        render();
    });
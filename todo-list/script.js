// ===== 待办事项应用 =====

class TodoApp {
    constructor() {
        this.todos = [];
        this.currentFilter = 'all';
        this.currentSort = 'date';
        this.editingId = null;
        this.storageKey = 'todoAppData';
        
        this.init();
    }

    init() {
        this.loadTodos();
        this.setupEventListeners();
        this.render();
    }

    // ===== 事件监听 =====
    setupEventListeners() {
        // 输入
        const addBtn = document.getElementById('addBtn');
        const todoInput = document.getElementById('todoInput');
        const todoForm = document.querySelector('.input-container');
        
        addBtn.addEventListener('click', () => this.addTodo());
        todoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTodo();
        });
        
        // 筛选
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                e.target.closest('.filter-btn').classList.add('active');
                this.currentFilter = e.target.closest('.filter-btn').dataset.filter;
                this.render();
            });
        });
        
        // 排序
        document.getElementById('sortPriority').addEventListener('click', () => {
            this.currentSort = this.currentSort === 'priority' ? 'date' : 'priority';
            document.getElementById('sortPriority').classList.toggle('active');
            document.getElementById('sortDate').classList.remove('active');
            this.render();
        });
        
        document.getElementById('sortDate').addEventListener('click', () => {
            this.currentSort = this.currentSort === 'date' ? 'priority' : 'date';
            document.getElementById('sortDate').classList.toggle('active');
            document.getElementById('sortPriority').classList.remove('active');
            this.render();
        });
        
        // 清空已完成
        document.getElementById('clearCompleted').addEventListener('click', () => {
            if (confirm('确定要删除所有已完成的任务吗？')) {
                this.todos = this.todos.filter(todo => !todo.completed);
                this.saveTodos();
                this.render();
            }
        });
        
        // 模态框
        const closeModal = document.getElementById('closeModal');
        const cancelBtn = document.getElementById('cancelBtn');
        const saveBtn = document.getElementById('saveBtn');
        const editModal = document.getElementById('editModal');
        
        closeModal.addEventListener('click', () => this.closeModal());
        cancelBtn.addEventListener('click', () => this.closeModal());
        saveBtn.addEventListener('click', () => this.saveTodoEdit());
        
        editModal.addEventListener('click', (e) => {
            if (e.target === editModal) this.closeModal();
        });
    }

    // ===== 添加待办事项 =====
    addTodo() {
        const input = document.getElementById('todoInput');
        const priority = document.getElementById('prioritySelect').value;
        const category = document.getElementById('categorySelect').value;
        const text = input.value.trim();
        
        if (!text) {
            alert('请输入待办事项');
            input.focus();
            return;
        }
        
        const todo = {
            id: Date.now(),
            text,
            priority,
            category,
            completed: false,
            createdAt: new Date().toISOString()
        };
        
        this.todos.unshift(todo);
        this.saveTodos();
        this.render();
        
        input.value = '';
        input.focus();
    }

    // ===== 切换完成状态 =====
    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            this.saveTodos();
            this.render();
        }
    }

    // ===== 删除待办事项 =====
    deleteTodo(id) {
        if (confirm('确定要删除这个任务吗？')) {
            this.todos = this.todos.filter(t => t.id !== id);
            this.saveTodos();
            this.render();
        }
    }

    // ===== 编辑待办事项 =====
    editTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (!todo) return;
        
        this.editingId = id;
        document.getElementById('editInput').value = todo.text;
        document.getElementById('editPriority').value = todo.priority;
        document.getElementById('editCategory').value = todo.category;
        
        document.getElementById('editModal').classList.add('active');
        document.getElementById('editInput').focus();
    }

    // ===== 保存编辑 =====
    saveTodoEdit() {
        const todo = this.todos.find(t => t.id === this.editingId);
        if (!todo) return;
        
        const newText = document.getElementById('editInput').value.trim();
        if (!newText) {
            alert('请输入内容');
            return;
        }
        
        todo.text = newText;
        todo.priority = document.getElementById('editPriority').value;
        todo.category = document.getElementById('editCategory').value;
        
        this.saveTodos();
        this.render();
        this.closeModal();
    }

    // ===== 关闭模态框 =====
    closeModal() {
        document.getElementById('editModal').classList.remove('active');
        this.editingId = null;
    }

    // ===== 筛选待办事项 =====
    getFilteredTodos() {
        let filtered = this.todos;
        
        if (this.currentFilter === 'active') {
            filtered = filtered.filter(t => !t.completed);
        } else if (this.currentFilter === 'completed') {
            filtered = filtered.filter(t => t.completed);
        }
        
        return filtered;
    }

    // ===== 排序待办事项 =====
    getSortedTodos(todos) {
        const sorted = [...todos];
        
        if (this.currentSort === 'priority') {
            const priorityOrder = { high: 0, medium: 1, low: 2 };
            sorted.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
        } else {
            sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        }
        
        return sorted;
    }

    // ===== 渲染界面 =====
    render() {
        this.updateStats();
        this.renderTodos();
    }

    // ===== 更新统计信息 =====
    updateStats() {
        const total = this.todos.length;
        const completed = this.todos.filter(t => t.completed).length;
        const active = total - completed;
        const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
        
        document.getElementById('totalCount').textContent = total;
        document.getElementById('activeCount').textContent = active;
        document.getElementById('completedCount').textContent = completed;
        document.getElementById('percentage').textContent = percentage + '%';
    }

    // ===== 渲染待办事项列表 =====
    renderTodos() {
        const todosList = document.getElementById('todosList');
        const emptyState = document.getElementById('emptyState');
        
        const filtered = this.getFilteredTodos();
        const sorted = this.getSortedTodos(filtered);
        
        if (sorted.length === 0) {
            todosList.innerHTML = '';
            emptyState.style.display = 'block';
            return;
        }
        
        emptyState.style.display = 'none';
        todosList.innerHTML = sorted.map(todo => this.renderTodoItem(todo)).join('');
        
        // 添加事件监听
        sorted.forEach(todo => {
            const item = document.querySelector(`[data-id="${todo.id}"]`);
            if (item) {
                item.querySelector('.checkbox').addEventListener('change', () => {
                    this.toggleTodo(todo.id);
                });
                
                item.querySelector('.edit').addEventListener('click', () => {
                    this.editTodo(todo.id);
                });
                
                item.querySelector('.delete').addEventListener('click', () => {
                    this.deleteTodo(todo.id);
                });
            }
        });
    }

    // ===== 渲染单个待办项目 =====
    renderTodoItem(todo) {
        const date = new Date(todo.createdAt);
        const dateStr = date.toLocaleDateString('zh-CN', { 
            month: 'short', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        const categoryLabels = {
            'work': '工作',
            'personal': '个人',
            'shopping': '购物',
            'health': '健康',
            'other': '其他'
        };
        
        const priorityLabels = {
            'high': '高',
            'medium': '中',
            'low': '低'
        };
        
        return `
            <div class="todo-item priority-${todo.priority} ${todo.completed ? 'completed' : ''}" data-id="${todo.id}">
                <input type="checkbox" class="checkbox" ${todo.completed ? 'checked' : ''}>
                <div class="todo-content">
                    <div class="todo-text">${this.escapeHtml(todo.text)}</div>
                    <div class="todo-meta">
                        <span class="todo-badge badge-priority-${todo.priority}">
                            优先级: ${priorityLabels[todo.priority]}
                        </span>
                        <span class="todo-badge badge-category">
                            ${categoryLabels[todo.category]}
                        </span>
                        <span class="todo-date">${dateStr}</span>
                    </div>
                </div>
                <div class="todo-actions">
                    <button class="todo-btn edit" title="编辑">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="todo-btn delete" title="删除">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>
        `;
    }

    // ===== 转义HTML =====
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // ===== 本地存储 =====
    saveTodos() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.todos));
    }

    loadTodos() {
        const data = localStorage.getItem(this.storageKey);
        this.todos = data ? JSON.parse(data) : [];
    }
}

// ===== 初始化应用 =====
document.addEventListener('DOMContentLoaded', () => {
    new TodoApp();
});
document.addEventListener('DOMContentLoaded', function() {
            const taskInput = document.getElementById('taskInput');
            const addTaskBtn = document.getElementById('addTaskBtn');
            const taskList = document.getElementById('taskList');
            const taskCount = document.getElementById('taskCount');
            const clearAllBtn = document.getElementById('clearAllBtn');
            const filterBtns = document.querySelectorAll('.filter-btn');
            
            let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
            let currentFilter = 'all';

            // Render tasks with animation
            function renderTasks() {
                taskList.innerHTML = '';
                
                const filteredTasks = tasks.filter(task => {
                    if (currentFilter === 'all') return true;
                    if (currentFilter === 'completed') return task.completed;
                    if (currentFilter === 'pending') return !task.completed;
                });

                if (filteredTasks.length === 0) {
                    taskList.innerHTML = '<p class="empty">No tasks found. Add one above! ✨</p>';
                } else {
                    filteredTasks.forEach((task, index) => {
                        const taskItem = document.createElement('li');
                        taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
                        taskItem.style.animationDelay = `${index * 0.1}s`;
                        taskItem.innerHTML = `
                            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} data-id="${index}">
                            <span class="task-text ${task.completed ? 'completed' : ''}">${task.text}</span>
                            <button class="delete-btn" data-id="${index}"><i class="fas fa-trash"></i></button>
                        `;
                        taskList.appendChild(taskItem);
                    });
                }

                updateTaskCount();
            }

            function updateTaskCount() {
                const totalTasks = tasks.length;
                const completedTasks = tasks.filter(task => task.completed).length;
                taskCount.innerHTML = `<i class="fas fa-tasks"></i> ${completedTasks}/${totalTasks} tasks`;
            }

            function addTask() {
                const text = taskInput.value.trim();
                if (text) {
                    // Animation effect
                    addTaskBtn.innerHTML = '<i class="fas fa-check"></i> Added!';
                    setTimeout(() => {
                        addTaskBtn.innerHTML = '<i class="fas fa-plus"></i> Add';
                    }, 1000);
                    
                    tasks.push({ text, completed: false });
                    taskInput.value = '';
                    saveTasks();
                    renderTasks();
                    
                    // Bounce animation
                    addTaskBtn.style.transform = 'scale(1.1)';
                    setTimeout(() => {
                        addTaskBtn.style.transform = 'scale(1)';
                    }, 300);
                } else {
                    // Shake animation for empty input
                    taskInput.style.animation = 'shake 0.5s';
                    setTimeout(() => {
                        taskInput.style.animation = '';
                    }, 500);
                }
            }

            function deleteTask(index) {
                // Slide out animation
                const taskItem = document.querySelector(`.delete-btn[data-id="${index}"]`).closest('.task-item');
                taskItem.style.transform = 'translateX(100%)';
                taskItem.style.opacity = '0';
                
                setTimeout(() => {
                    tasks.splice(index, 1);
                    saveTasks();
                    renderTasks();
                }, 300);
            }

            function toggleTask(index) {
                tasks[index].completed = !tasks[index].completed;
                saveTasks();
                
                // Pulse animation
                const taskItem = document.querySelector(`.task-checkbox[data-id="${index}"]`).closest('.task-item');
                taskItem.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    taskItem.style.transform = 'scale(1)';
                }, 200);
                
                renderTasks();
            }

            function clearAllTasks() {
                if (tasks.length === 0) return;
                
                if (confirm('Are you sure you want to delete all tasks?')) {
                    // Fade out all tasks
                    const items = document.querySelectorAll('.task-item');
                    items.forEach((item, i) => {
                        item.style.transition = 'all 0.3s ease';
                        item.style.transform = 'scale(0.8)';
                        item.style.opacity = '0';
                    });
                    
                    setTimeout(() => {
                        tasks = [];
                        saveTasks();
                        renderTasks();
                    }, 300);
                }
            }

            function filterTasks(filter) {
                currentFilter = filter;
                filterBtns.forEach(btn => {
                    btn.classList.toggle('active', btn.dataset.filter === filter);
                    
                    // Button pulse effect
                    if (btn.dataset.filter === filter) {
                        btn.style.transform = 'scale(1.05)';
                        setTimeout(() => {
                            btn.style.transform = 'scale(1)';
                        }, 200);
                    }
                });
                renderTasks();
            }

            function saveTasks() {
                localStorage.setItem('tasks', JSON.stringify(tasks));
            }

            // Event listeners
            addTaskBtn.addEventListener('click', addTask);
            
            taskInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') addTask();
            });

            clearAllBtn.addEventListener('click', clearAllTasks);

            filterBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    filterTasks(btn.dataset.filter);
                });
            });

            taskList.addEventListener('click', (e) => {
                if (e.target.classList.contains('delete-btn') || e.target.closest('.delete-btn')) {
                    const index = e.target.dataset.id || e.target.closest('.delete-btn').dataset.id;
                    deleteTask(index);
                } else if (e.target.classList.contains('task-checkbox') || e.target.closest('.task-checkbox')) {
                    const index = e.target.dataset.id || e.target.closest('.task-checkbox').dataset.id;
                    toggleTask(index);
                }
            });

            // Initial render
            renderTasks();
            
            // Add shake animation for empty input
            const style = document.createElement('style');
            style.textContent = `
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    20% { transform: translateX(-10px); }
                    40% { transform: translateX(10px); }
                    60% { transform: translateX(-10px); }
                    80% { transform: translateX(10px); }
                }
            `;
            document.head.appendChild(style);
        });
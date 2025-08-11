import React, { useState, useEffect } from 'react';
import './App.css'; // Import your CSS file
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheckCircle, faPlus, faTrash, faTasks } from '@fortawesome/free-solid-svg-icons';

const TodoList = () => {
    // State variables
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem('tasks');
        return savedTasks ? JSON.parse(savedTasks) : [];
    });
    const [taskInput, setTaskInput] = useState('');
    const [currentFilter, setCurrentFilter] = useState('all');

    // Save tasks to local storage whenever they change
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    const addTask = () => {
        const text = taskInput.trim();
        if (text) {
            setTasks([...tasks, { text, completed: false }]);
            setTaskInput('');
        }
    };

    const deleteTask = (index) => {
        setTasks(tasks.filter((_, i) => i !== index));
    };

    const toggleTask = (index) => {
        setTasks(
            tasks.map((task, i) => 
                i === index ? { ...task, completed: !task.completed } : task
            )
        );
    };

    const clearAllTasks = () => {
        if (window.confirm('Are you sure you want to delete all tasks?')) {
            setTasks([]);
        }
    };

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === 'all') return true;
        if (currentFilter === 'completed') return task.completed;
        if (currentFilter === 'pending') return !task.completed;
        return false;
    });

    const completedTasksCount = tasks.filter(task => task.completed).length;

    return (
        <div className="container">
            <header>
                <h1><FontAwesomeIcon icon={faCheckCircle} /> Yuvej's To-Do List</h1>
                <p>A colorful task manager by <a href="https://yuvejkumar.github.io" target="_blank" rel="noopener noreferrer">Yuvej Kumar</a></p>
            </header>

            <div className="input-section">
                <input 
                    type="text" 
                    id="taskInput" 
                    placeholder="✏️ Add a new task..." 
                    value={taskInput}
                    onChange={(e) => setTaskInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTask()}
                />
                <button id="addTaskBtn" onClick={addTask}><FontAwesomeIcon icon={faPlus} /> Add</button>
            </div>

            <div className="filters">
                <button 
                    className={`filter-btn ${currentFilter === 'all' ? 'active' : ''}`} 
                    onClick={() => setCurrentFilter('all')}
                >
                    All Tasks
                </button>
                <button 
                    className={`filter-btn ${currentFilter === 'pending' ? 'active' : ''}`} 
                    onClick={() => setCurrentFilter('pending')}
                >
                    Pending
                </button>
                <button 
                    className={`filter-btn ${currentFilter === 'completed' ? 'active' : ''}`} 
                    onClick={() => setCurrentFilter('completed')}
                >
                    Completed
                </button>
            </div>

            <ul id="taskList">
                {filteredTasks.length === 0 ? (
                    <p className="empty">No tasks found. Add one above! ✨</p>
                ) : (
                    filteredTasks.map((task, index) => (
                        <li key={index} className={`task-item ${task.completed ? 'completed' : ''}`}>
                            <input
                                type="checkbox"
                                className="task-checkbox"
                                checked={task.completed}
                                onChange={() => toggleTask(index)}
                            />
                            <span className={`task-text ${task.completed ? 'completed' : ''}`}>
                                {task.text}
                            </span>
                            <button className="delete-btn" onClick={() => deleteTask(index)}>
                                <FontAwesomeIcon icon={faTrash} />
                            </button>
                        </li>
                    ))
                )}
            </ul>

            <div className="stats">
                <span><FontAwesomeIcon icon={faTasks} /> {completedTasksCount}/{tasks.length} tasks</span>
                <button id="clearAllBtn" onClick={clearAllTasks}><FontAwesomeIcon icon={faTrash} /> Clear All</button>
            </div>
        </div>
    );
};

export default TodoList;
import React, { useState } from 'react';
import { Plus, Trash2, CheckCircle2, Circle } from 'lucide-react';
import './index.css';

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Design the new landing page', completed: false },
    { id: 2, text: 'Review pull requests', completed: true },
    { id: 3, text: 'Update documentation for hooks', completed: false },
  ]);
  const [inputValue, setInputValue] = useState('');

  const addTask = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    const newTask = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false,
    };
    setTasks([newTask, ...tasks]);
    setInputValue('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="app-container">
      <div className="background-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      
      <main className="main-content">
        <div className="glass-panel">
          <header className="header">
            <h1>Dynamic List App</h1>
            <p>Manage your tasks beautifully</p>
          </header>

          <form onSubmit={addTask} className="add-task-form">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="What needs to be done?"
              className="task-input"
            />
            <button type="submit" className="add-btn" disabled={!inputValue.trim()}>
              <Plus size={20} />
              <span>Add</span>
            </button>
          </form>

          <div className="tasks-container">
            {tasks.length === 0 ? (
              <div className="empty-state">
                <p>No tasks yet. Add one above!</p>
              </div>
            ) : (
              <ul className="task-list">
                {tasks.map((task) => (
                  <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                    <button 
                      className="toggle-btn" 
                      onClick={() => toggleTask(task.id)}
                      aria-label="Toggle task completion"
                    >
                      {task.completed ? (
                        <CheckCircle2 size={24} className="icon-completed" />
                      ) : (
                        <Circle size={24} className="icon-pending" />
                      )}
                    </button>
                    <span className="task-text">{task.text}</span>
                    <button 
                      className="delete-btn" 
                      onClick={() => deleteTask(task.id)}
                      aria-label="Delete task"
                    >
                      <Trash2 size={20} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

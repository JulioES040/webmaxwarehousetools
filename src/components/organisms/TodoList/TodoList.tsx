'use client';

import React, { useState, useEffect, useCallback } from 'react';
import styles from './TodoList.module.css';

interface Todo {
    id: string;
    title: string;
    description: string;
    dueDate: string; // YYYY-MM-DD
    completed: boolean;
    createdAt: number;
}

interface TodoListProps {
    onBack: () => void;
}

const STORAGE_KEY = 'webmax-todos';

const TodoList: React.FC<TodoListProps> = ({ onBack }) => {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [fadingOut, setFadingOut] = useState<string | null>(null);

    // Load from localStorage
    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) setTodos(JSON.parse(stored));
        } catch { /* ignore */ }
    }, []);

    // Save to localStorage
    const saveTodos = useCallback((next: Todo[]) => {
        setTodos(next);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }, []);

    const handleAdd = () => {
        if (!title.trim()) return;

        const newTodo: Todo = {
            id: Date.now().toString() + Math.random().toString(36).slice(2, 6),
            title: title.trim(),
            description: description.trim(),
            dueDate,
            completed: false,
            createdAt: Date.now(),
        };

        saveTodos([newTodo, ...todos]);
        setTitle('');
        setDescription('');
        setDueDate('');
    };

    const handleComplete = (id: string) => {
        setFadingOut(id);
        // Wait for animation then remove
        setTimeout(() => {
            saveTodos(todos.filter(t => t.id !== id));
            setFadingOut(null);
        }, 500);
    };

    const handleDelete = (id: string) => {
        setFadingOut(id);
        setTimeout(() => {
            saveTodos(todos.filter(t => t.id !== id));
            setFadingOut(null);
        }, 400);
    };

    const formatDate = (dateStr: string) => {
        if (!dateStr) return '';
        const [y, m, d] = dateStr.split('-');
        return `${m}/${d}/${y}`;
    };

    const isOverdue = (dateStr: string) => {
        if (!dateStr) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const due = new Date(dateStr + 'T00:00:00');
        return due < today;
    };

    const isToday = (dateStr: string) => {
        if (!dateStr) return false;
        const today = new Date();
        const d = new Date(dateStr + 'T00:00:00');
        return d.getFullYear() === today.getFullYear() &&
            d.getMonth() === today.getMonth() &&
            d.getDate() === today.getDate();
    };

    const getDaysLeft = (dateStr: string) => {
        if (!dateStr) return null;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const due = new Date(dateStr + 'T00:00:00');
        const diff = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        if (diff < 0) return `${Math.abs(diff)}d overdue`;
        if (diff === 0) return 'Due today';
        if (diff === 1) return 'Due tomorrow';
        return `${diff}d left`;
    };

    const activeTodos = todos.filter(t => !t.completed);

    return (
        <div className={styles.container}>
            {/* Header */}
            <div className={styles.header}>
                <button type="button" className={styles.backBtn} onClick={onBack} id="todo-back">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" />
                    </svg>
                    Back to Dashboard
                </button>
                <div className={styles.titleGroup}>
                    <div className={styles.titleIcon}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
                        </svg>
                    </div>
                    <div>
                        <h2 className={styles.title}>To-Do List</h2>
                        <p className={styles.subtitle}>
                            {activeTodos.length === 0 ? 'All caught up! Add a task to get started.' : `${activeTodos.length} task${activeTodos.length !== 1 ? 's' : ''} pending`}
                        </p>
                    </div>
                </div>
            </div>

            {/* Add Todo Form */}
            <div className={styles.addForm}>
                <div className={styles.formGlass} />
                <div className={styles.formContent}>
                    <div className={styles.formRow}>
                        <div className={styles.formField}>
                            <label className={styles.fieldLabel}>Title</label>
                            <input
                                id="todo-title"
                                type="text"
                                className={styles.textInput}
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="What needs to be done?"
                                onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                            />
                        </div>
                        <div className={styles.formField}>
                            <label className={styles.fieldLabel}>Due Date</label>
                            <input
                                id="todo-due-date"
                                type="date"
                                className={styles.dateInput}
                                value={dueDate}
                                onChange={(e) => setDueDate(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className={styles.formField}>
                        <label className={styles.fieldLabel}>Description <span className={styles.optional}>(optional)</span></label>
                        <textarea
                            id="todo-description"
                            className={styles.descInput}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Add more details..."
                            rows={2}
                        />
                    </div>
                    <button
                        id="todo-add-btn"
                        type="button"
                        className={styles.addBtn}
                        disabled={!title.trim()}
                        onClick={handleAdd}
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        Add Task
                    </button>
                </div>
            </div>

            {/* Todo List */}
            <div className={styles.todoList}>
                {activeTodos.length === 0 && (
                    <div className={styles.emptyState}>
                        <div className={styles.emptyIcon}>
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
                            </svg>
                        </div>
                        <p className={styles.emptyText}>No tasks yet. Add one above!</p>
                    </div>
                )}

                {activeTodos.map((todo) => (
                    <div
                        key={todo.id}
                        className={`${styles.todoItem} ${fadingOut === todo.id ? styles.todoFadingOut : ''} ${todo.dueDate && isOverdue(todo.dueDate) ? styles.todoOverdue : ''}`}
                    >
                        <div className={styles.todoGlass} />
                        <div className={styles.todoContent}>
                            {/* Checkbox */}
                            <button
                                type="button"
                                className={styles.checkBtn}
                                onClick={() => handleComplete(todo.id)}
                                title="Mark as done"
                            >
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M20 6L9 17l-5-5" />
                                </svg>
                            </button>

                            {/* Info */}
                            <div className={styles.todoInfo}>
                                <h4 className={styles.todoTitle}>{todo.title}</h4>
                                {todo.description && (
                                    <p className={styles.todoDesc}>{todo.description}</p>
                                )}
                                {todo.dueDate && (
                                    <div className={styles.todoDue}>
                                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                                        </svg>
                                        <span>{formatDate(todo.dueDate)}</span>
                                        <span className={`${styles.dueTag} ${isOverdue(todo.dueDate) ? styles.dueOverdue : ''} ${isToday(todo.dueDate) ? styles.dueToday : ''}`}>
                                            {getDaysLeft(todo.dueDate)}
                                        </span>
                                    </div>
                                )}
                            </div>

                            {/* Delete */}
                            <button
                                type="button"
                                className={styles.deleteBtn}
                                onClick={() => handleDelete(todo.id)}
                                title="Delete task"
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
                                </svg>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TodoList;

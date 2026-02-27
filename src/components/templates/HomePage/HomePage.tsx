'use client';

import React, { useState } from 'react';
import { Sidebar, Navbar, DateReplacer, UnitConverter, TodoList, Productivity } from '@/components/organisms';
import { ToolCard } from '@/components/molecules';
import styles from './HomePage.module.css';

import {
    LuCalendarDays,
    LuArrowLeftRight,
    LuListTodo,
    LuTrendingUp,
} from 'react-icons/lu';

// Map sidebar tool IDs to ActiveTool
const toolMap: Record<string, ActiveTool> = {
    'tool-dateReplacer': 'dateReplacer',
    'tool-unitConverter': 'unitConverter',
    'tool-todoList': 'todoList',
    'tool-productivity': 'productivity',
};

type ActiveTool = 'dateReplacer' | 'unitConverter' | 'todoList' | 'productivity' | null;

const HomePage: React.FC = () => {
    const [activeNav, setActiveNav] = useState('dashboard');
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [activeTool, setActiveTool] = useState<ActiveTool>(null);

    const handleBackToDashboard = () => {
        setActiveTool(null);
        setActiveNav('dashboard');
    };

    const handleNavClick = (id: string) => {
        if (toolMap[id]) {
            setActiveTool(toolMap[id]);
            setActiveNav(id);
            return;
        }
        setActiveNav(id);
        setActiveTool(null);
    };

    const renderContent = () => {
        // If a tool is active, render it
        if (activeTool === 'dateReplacer') {
            return <DateReplacer onBack={handleBackToDashboard} />;
        }

        if (activeTool === 'unitConverter') {
            return <UnitConverter onBack={handleBackToDashboard} />;
        }

        if (activeTool === 'todoList') {
            return <TodoList onBack={handleBackToDashboard} />;
        }

        if (activeTool === 'productivity') {
            return <Productivity onBack={handleBackToDashboard} />;
        }

        // Dashboard view with tool cards
        if (activeNav === 'dashboard') {
            return (
                <div className={styles.dashboardContent}>
                    <div className={styles.welcomeSection}>
                        <h2 className={styles.welcomeTitle}>Welcome to WebMAX</h2>
                        <p className={styles.welcomeSubtitle}>
                            Select a tool below to get started.
                        </p>
                    </div>
                    <div className={styles.toolGrid}>
                        <ToolCard
                            id="tool-date-replacer"
                            icon={<LuCalendarDays size={28} />}
                            title="Date Replacer"
                            description="Paste text with old dates and replace them all with today's date instantly."
                            color="accent"
                            onClick={() => { setActiveTool('dateReplacer'); setActiveNav('tool-dateReplacer'); }}
                        />
                        <ToolCard
                            id="tool-unit-converter"
                            icon={<LuArrowLeftRight size={28} />}
                            title="Unit Converter"
                            description="Convert between all types of measurements: length, weight, volume, temperature, and more."
                            color="primary"
                            onClick={() => { setActiveTool('unitConverter'); setActiveNav('tool-unitConverter'); }}
                        />
                        <ToolCard
                            id="tool-todo-list"
                            icon={<LuListTodo size={28} />}
                            title="To-Do List"
                            description="Manage your daily tasks with a clean and efficient task manager."
                            color="secondary"
                            onClick={() => { setActiveTool('todoList'); setActiveNav('tool-todoList'); }}
                        />
                        <ToolCard
                            id="tool-productivity"
                            icon={<LuTrendingUp size={28} />}
                            title="Productivity"
                            description="Track your workday breaks. 1 hour of personal breaks in a 9-hour shift."
                            color="accent"
                            onClick={() => { setActiveTool('productivity'); setActiveNav('tool-productivity'); }}
                        />
                    </div>
                </div>
            );
        }

        // Other nav item placeholder
        return (
            <div className={styles.contentPlaceholder}>
                <div className={styles.activeSection}>
                    <h2 className={styles.sectionTitle}>
                        {activeNav.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
                    </h2>
                    <p className={styles.sectionDescription}>
                        Select a section from the sidebar to navigate.
                    </p>
                </div>
            </div>
        );
    };

    return (
        <div className={`${styles.layout} ${sidebarCollapsed ? styles.sidebarCollapsed : ''}`}>
            <Sidebar
                activeItem={activeNav}
                onNavClick={handleNavClick}
                onCollapse={(collapsed) => setSidebarCollapsed(collapsed)}
            />
            <Navbar className={sidebarCollapsed ? styles.navbarCollapsed : ''} />
            <main className={styles.mainContent}>
                {renderContent()}
            </main>
        </div>
    );
};

export default HomePage;

'use client';

import React, { useState } from 'react';
import {
    LuCalendarDays,
    LuArrowLeftRight,
    LuListTodo,
    LuTrendingUp,
    LuSun,
    LuMoon,
    LuChevronsLeft,
} from 'react-icons/lu';
import { useTheme } from '@/context/ThemeContext';
import styles from './Sidebar.module.css';

export interface SidebarNavItem {
    id: string;
    label: string;
    icon: React.ReactNode;
    badge?: number;
}

interface SidebarProps {
    activeItem?: string;
    onNavClick?: (id: string) => void;
    onCollapse?: (collapsed: boolean) => void;
    className?: string;
}

/* ---- All nav items defined inside the Sidebar ---- */
const toolItems: SidebarNavItem[] = [
    { id: 'tool-dateReplacer', label: 'Date Replacer', icon: <LuCalendarDays size={18} /> },
    { id: 'tool-unitConverter', label: 'Unit Converter', icon: <LuArrowLeftRight size={18} /> },
    { id: 'tool-todoList', label: 'To-Do List', icon: <LuListTodo size={18} /> },
    { id: 'tool-productivity', label: 'Productivity', icon: <LuTrendingUp size={18} /> },
];

const Sidebar: React.FC<SidebarProps> = ({
    activeItem,
    onNavClick,
    onCollapse,
    className = '',
}) => {
    const [collapsed, setCollapsed] = useState(false);
    const { isDark, toggleTheme } = useTheme();

    const handleCollapse = () => {
        const next = !collapsed;
        setCollapsed(next);
        onCollapse?.(next);
    };

    const renderNavItem = (item: SidebarNavItem) => {
        const isActive = activeItem === item.id;
        return (
            <button
                key={item.id}
                id={`nav-${item.id}`}
                type="button"
                className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
                onClick={() => onNavClick?.(item.id)}
                title={collapsed ? item.label : undefined}
            >
                <span className={styles.navIcon}>{item.icon}</span>
                {!collapsed && <span className={styles.navLabel}>{item.label}</span>}
                {!collapsed && item.badge !== undefined && (
                    <span className={styles.badge}>{item.badge}</span>
                )}
                {collapsed && item.badge !== undefined && (
                    <span className={styles.badgeDot} />
                )}
            </button>
        );
    };

    return (
        <aside
            id="sidebar"
            className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''} ${className}`}
        >
            <div className={styles.glassBackground} />

            <div className={styles.inner}>
                {/* Brand */}
                <div className={styles.brandArea}>
                    <div className={styles.logo}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M2 20V4L12 14L22 4V20"
                                stroke="white"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>
                    {!collapsed && <span className={styles.brandName}>WebMAX</span>}
                </div>

                {/* Nav */}
                <nav className={styles.nav}>
                    {/* Tools Group */}
                    <div className={styles.navGroup}>
                        {!collapsed && <span className={styles.navGroupLabel}>Tools</span>}
                        <div className={styles.navList}>
                            {toolItems.map(renderNavItem)}
                        </div>
                    </div>
                </nav>

                {/* Footer */}
                <div className={styles.footer}>
                    <div className={styles.divider} />

                    {/* Dark Mode */}
                    <button
                        id="sidebar-dark-toggle"
                        type="button"
                        className={styles.darkBtn}
                        onClick={toggleTheme}
                        title={isDark ? 'Light mode' : 'Dark mode'}
                    >
                        <span className={styles.darkIcon}>
                            {isDark ? <LuSun size={17} /> : <LuMoon size={17} />}
                        </span>
                        {!collapsed && (
                            <span className={styles.darkLabel}>
                                {isDark ? 'Light Mode' : 'Dark Mode'}
                            </span>
                        )}
                    </button>

                    {/* Collapse */}
                    <button
                        id="sidebar-collapse-toggle"
                        type="button"
                        className={styles.collapseBtn}
                        onClick={handleCollapse}
                        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                    >
                        <LuChevronsLeft
                            size={18}
                            className={`${styles.collapseIcon} ${collapsed ? styles.rotated : ''}`}
                        />
                        {!collapsed && <span className={styles.collapseLabel}>Collapse</span>}
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;

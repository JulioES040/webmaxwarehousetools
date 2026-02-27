'use client';

import React from 'react';
import styles from './NavItem.module.css';

interface NavItemProps {
    icon: React.ReactNode;
    label: string;
    active?: boolean;
    collapsed?: boolean;
    onClick?: () => void;
    id?: string;
    badge?: number;
}

const NavItem: React.FC<NavItemProps> = ({
    icon,
    label,
    active = false,
    collapsed = false,
    onClick,
    id,
    badge,
}) => {
    return (
        <button
            id={id}
            type="button"
            className={`${styles.navItem} ${active ? styles.active : ''} ${collapsed ? styles.collapsed : ''}`}
            onClick={onClick}
            title={collapsed ? label : undefined}
        >
            <span className={styles.iconWrapper}>
                {icon}
                {active && <span className={styles.activeIndicator} />}
            </span>
            {!collapsed && (
                <span className={styles.label}>{label}</span>
            )}
            {!collapsed && badge !== undefined && badge > 0 && (
                <span className={styles.badge}>{badge > 99 ? '99+' : badge}</span>
            )}
        </button>
    );
};

export default NavItem;

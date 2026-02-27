'use client';

import React from 'react';
import { ToggleSwitch, Text } from '@/components/atoms';
import styles from './DarkModeToggle.module.css';

interface DarkModeToggleProps {
    darkMode: boolean;
    onToggle: ((value: boolean) => void) | (() => void);
    collapsed?: boolean;
    id?: string;
}

const DarkModeToggle: React.FC<DarkModeToggleProps> = ({
    darkMode,
    onToggle,
    collapsed = false,
    id,
}) => {
    return (
        <div id={id} className={`${styles.container} ${collapsed ? styles.collapsed : ''}`}>
            {!collapsed && (
                <div className={styles.labelGroup}>
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={styles.icon}
                    >
                        <path d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z" />
                    </svg>
                    <Text size="sm" weight="medium" color="secondary" className={styles.label}>
                        Dark Mode
                    </Text>
                </div>
            )}
            <ToggleSwitch
                checked={darkMode}
                onChange={onToggle}
                id="dark-mode-switch"
            />
        </div>
    );
};

export default DarkModeToggle;

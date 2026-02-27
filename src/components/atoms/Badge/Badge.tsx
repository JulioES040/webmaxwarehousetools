import React from 'react';
import styles from './Badge.module.css';

interface BadgeProps {
    children: React.ReactNode;
    variant?: 'accent' | 'primary' | 'secondary' | 'light';
    className?: string;
    id?: string;
}

const Badge: React.FC<BadgeProps> = ({
    children,
    variant = 'accent',
    className = '',
    id,
}) => {
    return (
        <span id={id} className={`${styles.badge} ${styles[variant]} ${className}`}>
            {children}
        </span>
    );
};

export default Badge;

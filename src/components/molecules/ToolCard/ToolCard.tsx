'use client';

import React from 'react';
import styles from './ToolCard.module.css';

interface ToolCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    color?: 'accent' | 'primary' | 'secondary';
    onClick?: () => void;
    id?: string;
}

const ToolCard: React.FC<ToolCardProps> = ({
    icon,
    title,
    description,
    color = 'accent',
    onClick,
    id,
}) => {
    return (
        <button
            id={id}
            type="button"
            className={`${styles.card} ${styles[color]}`}
            onClick={onClick}
        >
            <div className={styles.iconWrapper}>
                {icon}
            </div>
            <div className={styles.info}>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.description}>{description}</p>
            </div>
            <div className={styles.arrow}>
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                </svg>
            </div>
            <div className={styles.shimmer} />
        </button>
    );
};

export default ToolCard;

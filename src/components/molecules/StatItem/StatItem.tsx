import React from 'react';
import styles from './StatItem.module.css';

interface StatItemProps {
    value: string;
    label: string;
    id?: string;
}

const StatItem: React.FC<StatItemProps> = ({ value, label, id }) => {
    return (
        <div id={id} className={styles.statItem}>
            <span className={styles.value}>{value}</span>
            <span className={styles.label}>{label}</span>
        </div>
    );
};

export default StatItem;

import React from 'react';
import styles from './GlowOrb.module.css';

interface GlowOrbProps {
    color?: 'accent' | 'primary' | 'secondary';
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

const GlowOrb: React.FC<GlowOrbProps> = ({
    color = 'accent',
    size = 'md',
    className = '',
}) => {
    return (
        <div
            className={`${styles.orb} ${styles[color]} ${styles[`size_${size}`]} ${className}`}
            aria-hidden="true"
        />
    );
};

export default GlowOrb;

'use client';

import React from 'react';
import styles from './Avatar.module.css';

interface AvatarProps {
    src?: string;
    alt?: string;
    name: string;
    size?: 'sm' | 'md' | 'lg';
    className?: string;
    id?: string;
}

const Avatar: React.FC<AvatarProps> = ({
    src,
    alt,
    name,
    size = 'md',
    className = '',
    id,
}) => {
    const initials = name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

    return (
        <div id={id} className={`${styles.avatar} ${styles[size]} ${className}`}>
            {src ? (
                <img src={src} alt={alt || name} className={styles.image} />
            ) : (
                <span className={styles.initials}>{initials}</span>
            )}
            <span className={styles.statusDot} />
        </div>
    );
};

export default Avatar;

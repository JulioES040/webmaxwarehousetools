import React from 'react';
import styles from './Text.module.css';

interface TextProps {
    children: React.ReactNode;
    size?: 'sm' | 'base' | 'md' | 'lg';
    color?: 'primary' | 'secondary' | 'light' | 'white' | 'muted';
    weight?: 'light' | 'regular' | 'medium' | 'semibold';
    className?: string;
    as?: 'p' | 'span' | 'div';
    id?: string;
}

const Text: React.FC<TextProps> = ({
    children,
    size = 'base',
    color = 'primary',
    weight = 'regular',
    className = '',
    as: Tag = 'p',
    id,
}) => {
    return (
        <Tag
            id={id}
            className={`${styles.text} ${styles[`size_${size}`]} ${styles[`color_${color}`]} ${styles[`weight_${weight}`]} ${className}`}
        >
            {children}
        </Tag>
    );
};

export default Text;

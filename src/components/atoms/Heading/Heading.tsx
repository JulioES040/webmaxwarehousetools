import React from 'react';
import styles from './Heading.module.css';

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

interface HeadingProps {
    children: React.ReactNode;
    as?: HeadingLevel;
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
    color?: 'primary' | 'light' | 'accent' | 'white';
    className?: string;
    id?: string;
}

const Heading: React.FC<HeadingProps> = ({
    children,
    as: Tag = 'h2',
    size = 'md',
    color = 'primary',
    className = '',
    id,
}) => {
    return (
        <Tag
            id={id}
            className={`${styles.heading} ${styles[`size_${size}`]} ${styles[`color_${color}`]} ${className}`}
        >
            {children}
        </Tag>
    );
};

export default Heading;

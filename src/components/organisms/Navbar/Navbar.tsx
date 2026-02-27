'use client';

import React, { useState, useEffect } from 'react';
import { LuClock, LuCalendar } from 'react-icons/lu';
import styles from './Navbar.module.css';

interface NavbarProps {
    className?: string;
}

const Navbar: React.FC<NavbarProps> = ({ className = '' }) => {
    const [currentTime, setCurrentTime] = useState<string>('');
    const [currentDate, setCurrentDate] = useState<string>('');

    useEffect(() => {
        const updateDateTime = () => {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');
            setCurrentTime(`${hours}:${minutes}:${seconds}`);
            const month = String(now.getMonth() + 1).padStart(2, '0');
            const day = String(now.getDate()).padStart(2, '0');
            const year = now.getFullYear();
            setCurrentDate(`${month}/${day}/${year}`);
        };
        updateDateTime();
        const interval = setInterval(updateDateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <header id="navbar" className={`${styles.navbar} ${className}`}>
            <div className={styles.glassBackground} />
            <div className={styles.content}>
                <div className={styles.dateTimeGroup}>
                    <div className={styles.timeBlock}>
                        <LuClock size={15} className={styles.icon} />
                        <span className={styles.time}>{currentTime}</span>
                    </div>
                    <div className={styles.separator} />
                    <div className={styles.dateBlock}>
                        <LuCalendar size={15} className={styles.icon} />
                        <span className={styles.date}>{currentDate}</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;

'use client';

import React from 'react';
import { Avatar, Text } from '@/components/atoms';
import styles from './UserProfile.module.css';

interface UserProfileProps {
    name: string;
    role: string;
    avatarSrc?: string;
    collapsed?: boolean;
    id?: string;
}

const UserProfile: React.FC<UserProfileProps> = ({
    name,
    role,
    avatarSrc,
    collapsed = false,
    id,
}) => {
    return (
        <div id={id} className={`${styles.profile} ${collapsed ? styles.collapsed : ''}`}>
            <Avatar
                name={name}
                src={avatarSrc}
                size={collapsed ? 'sm' : 'md'}
                id="sidebar-avatar"
            />
            {!collapsed && (
                <div className={styles.info}>
                    <Text size="sm" weight="semibold" color="primary" className={styles.name}>
                        {name}
                    </Text>
                    <Text size="sm" weight="regular" color="secondary" className={styles.role}>
                        {role}
                    </Text>
                </div>
            )}
        </div>
    );
};

export default UserProfile;

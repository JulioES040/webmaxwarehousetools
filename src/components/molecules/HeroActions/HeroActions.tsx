import React from 'react';
import Button from '@/components/atoms/Button';
import styles from './HeroActions.module.css';

interface HeroActionsProps {
    primaryLabel: string;
    secondaryLabel: string;
    onPrimaryClick?: () => void;
    onSecondaryClick?: () => void;
}

const HeroActions: React.FC<HeroActionsProps> = ({
    primaryLabel,
    secondaryLabel,
    onPrimaryClick,
    onSecondaryClick,
}) => {
    return (
        <div className={styles.actions}>
            <Button
                id="hero-cta-primary"
                variant="primary"
                size="lg"
                onClick={onPrimaryClick}
            >
                {primaryLabel}
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                </svg>
            </Button>
            <Button
                id="hero-cta-secondary"
                variant="outline"
                size="lg"
                onClick={onSecondaryClick}
            >
                <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                {secondaryLabel}
            </Button>
        </div>
    );
};

export default HeroActions;

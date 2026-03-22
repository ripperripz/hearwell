import type { ReactNode } from 'react';
import styles from './NmCard.module.css';

interface NmCardProps {
    children: ReactNode;
    className?: string;
    onClick?: () => void;
    padding?: 'sm' | 'md' | 'lg';
    id?: string;
}

export function NmCard({ children, className = '', onClick, padding = 'md', id }: NmCardProps) {
    return (
        <div
            className={`${styles.nmCard} ${styles[padding]} ${onClick ? styles.clickable : ''} ${className}`}
            onClick={onClick}
            id={id}
        >
            {children}
        </div>
    );
}

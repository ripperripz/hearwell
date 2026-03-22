import type { ReactNode } from 'react';
import styles from './NmInset.module.css';

interface NmInsetProps {
    children: ReactNode;
    className?: string;
}

export function NmInset({ children, className = '' }: NmInsetProps) {
    return <div className={`${styles.nmInset} ${className}`}>{children}</div>;
}

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import styles from './Button.module.css';

interface ButtonProps {
    variant?: 'primary' | 'ghost' | 'danger';
    children: ReactNode;
    onClick?: () => void;
    disabled?: boolean;
    fullWidth?: boolean;
    type?: 'button' | 'submit';
    id?: string;
}

export function Button({
    variant = 'primary',
    children,
    onClick,
    disabled = false,
    fullWidth = false,
    type = 'button',
    id,
}: ButtonProps) {
    return (
        <motion.button
            className={`${styles.btn} ${styles[variant]} ${fullWidth ? styles.fullWidth : ''}`}
            onClick={onClick}
            disabled={disabled}
            type={type}
            whileTap={disabled ? {} : { scale: 0.97 }}
            id={id}
        >
            {children}
        </motion.button>
    );
}

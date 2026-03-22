import { motion } from 'framer-motion';
import styles from './Toggle.module.css';

interface ToggleProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    id?: string;
}

export function Toggle({ checked, onChange, id }: ToggleProps) {
    return (
        <motion.button
            className={`${styles.toggle} ${checked ? styles.toggleOn : ''}`}
            onClick={() => onChange(!checked)}
            whileTap={{ scale: 0.95 }}
            id={id}
            type="button"
            aria-checked={checked}
            role="switch"
        >
            <div className={`${styles.thumb} ${checked ? styles.thumbOn : ''}`} />
        </motion.button>
    );
}

import { motion } from 'framer-motion';
import styles from './Chip.module.css';

interface ChipProps {
    label: string;
    selected: boolean;
    onClick: () => void;
}

export function Chip({ label, selected, onClick }: ChipProps) {
    return (
        <motion.button
            className={`${styles.chip} ${selected ? styles.selected : ''}`}
            onClick={onClick}
            whileTap={{ scale: 0.95 }}
        >
            {label}
        </motion.button>
    );
}

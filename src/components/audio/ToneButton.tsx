import { motion } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import styles from './ToneButton.module.css';

interface ToneButtonProps {
    isPlaying: boolean;
    onPress: () => void;
    onRelease: () => void;
    disabled?: boolean;
}

export function ToneButton({ isPlaying, onPress, onRelease, disabled = false }: ToneButtonProps) {
    const handleStart = (e: React.MouseEvent | React.TouchEvent) => {
        e.preventDefault();
        if (!disabled) onPress();
    };

    const handleEnd = (e: React.MouseEvent | React.TouchEvent) => {
        e.preventDefault();
        if (!disabled && isPlaying) onRelease();
    };

    return (
        <motion.button
            className={`${styles.toneButton} ${isPlaying ? styles.playing : styles.resting}`}
            onMouseDown={handleStart}
            onMouseUp={handleEnd}
            onMouseLeave={handleEnd}
            onTouchStart={handleStart}
            onTouchEnd={handleEnd}
            disabled={disabled}
            whileTap={disabled ? {} : { scale: 0.95 }}
            id="tone-button"
        >
            {isPlaying && <span className={styles.ripple} />}
            <Volume2 size={32} className={styles.icon} />
        </motion.button>
    );
}

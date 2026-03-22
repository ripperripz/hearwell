import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../../store/appStore';
import styles from './Toast.module.css';

export function Toast() {
    const toastMessage = useAppStore((s) => s.toastMessage);

    return (
        <AnimatePresence>
            {toastMessage && (
                <motion.div
                    className={styles.toast}
                    initial={{ opacity: 0, y: 20, x: '-50%' }}
                    animate={{ opacity: 1, y: 0, x: '-50%' }}
                    exit={{ opacity: 0, y: 20, x: '-50%' }}
                    transition={{ duration: 0.25 }}
                    id="toast"
                >
                    {toastMessage}
                </motion.div>
            )}
        </AnimatePresence>
    );
}

import { motion } from 'framer-motion';
import { useAppStore } from '../store/appStore';
import { OrbIcon } from '../components/ui/OrbIcon';
import { Button } from '../components/ui/Button';
import styles from './Confirmation.module.css';

const pageTransition = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] as any },
};

export function Confirmation() {
    const goTo = useAppStore((s) => s.goTo);
    const resetSession = useAppStore((s) => s.resetSession);

    return (
        <motion.div className={styles.confirmation} {...pageTransition} id="confirmation-screen">
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 10, stiffness: 200, delay: 0.2 }}
            >
                <OrbIcon size={100} emoji="✅" glowing color="var(--success)" />
            </motion.div>

            <h2 className={styles.confirmTitle}>Results Sent!</h2>
            <p className={styles.confirmSub}>
                Check your inbox for a detailed hearing report with personalized recommendations. If you don't see it, check your spam folder.
            </p>

            <div className={styles.confirmActions}>
                <Button variant="ghost" fullWidth onClick={() => goTo('edu')}>
                    Explore Education Hub
                </Button>
                <Button variant="ghost" fullWidth onClick={resetSession}>
                    Start New Screening
                </Button>
            </div>
        </motion.div>
    );
}

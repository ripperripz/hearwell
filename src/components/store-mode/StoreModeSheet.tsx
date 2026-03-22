import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../../store/appStore';
import { Button } from '../ui/Button';
import { QrDisplay } from './QrDisplay';
import styles from './StoreModeSheet.module.css';

export function StoreModeSheet() {
    const storeModeOpen = useAppStore((s) => s.storeModeOpen);
    const closeStoreMode = useAppStore((s) => s.closeStoreMode);
    const resetSession = useAppStore((s) => s.resetSession);

    const handleReset = () => {
        resetSession();
    };

    return (
        <AnimatePresence>
            {storeModeOpen && (
                <motion.div
                    className={styles.overlay}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={closeStoreMode}
                    id="store-mode-overlay"
                >
                    <motion.div
                        className={styles.sheet}
                        initial={{ y: '100%' }}
                        animate={{ y: 0 }}
                        exit={{ y: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className={styles.dragHandle} />
                        <h2 className={styles.sheetTitle}>Store Mode</h2>
                        <p className={styles.sheetSub}>
                            Enable store mode for in-store demonstrations. Scan the QR code to view results on a personal device.
                        </p>
                        <QrDisplay />
                        <div className={styles.sheetActions}>
                            <Button variant="danger" fullWidth onClick={handleReset}>
                                Reset Session
                            </Button>
                            <Button variant="ghost" fullWidth onClick={closeStoreMode}>
                                Close
                            </Button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

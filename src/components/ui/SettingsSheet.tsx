import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../../store/appStore';
import { Toggle } from './Toggle';
import { Slider } from './Slider';
import { Button } from './Button';
import { Divider } from './Divider';
import styles from './SettingsSheet.module.css';

export function SettingsSheet() {
    const settingsOpen = useAppStore((s) => s.settingsOpen);
    const closeSettings = useAppStore((s) => s.closeSettings);
    const preferences = useAppStore((s) => s.preferences);
    const setPreference = useAppStore((s) => s.setPreference);
    const resetSession = useAppStore((s) => s.resetSession);
    const showToast = useAppStore((s) => s.showToast);

    const handleClearData = () => {
        if (window.confirm('Clear all your data? This cannot be undone.')) {
            resetSession();
            showToast('All data cleared 🗑️');
            closeSettings();
        }
    };

    const handleExportPDF = () => {
        closeSettings();
        setTimeout(() => window.print(), 300);
    };

    return (
        <AnimatePresence>
            {settingsOpen && (
                <motion.div
                    className={styles.overlay}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={closeSettings}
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
                        <h3 className={styles.sheetTitle}>Settings</h3>

                        <div className={styles.section}>
                            <span className={styles.sectionLabel}>Audio</span>
                            <div className={styles.settingRow}>
                                <span className={styles.settingLabel}>Headphone mode</span>
                                <Toggle
                                    checked={preferences.headphoneMode}
                                    onChange={(v) => setPreference('headphoneMode', v)}
                                />
                            </div>
                            <div className={styles.settingRow}>
                                <span className={styles.settingLabel}>Volume level</span>
                            </div>
                            <Slider
                                min={0.1}
                                max={0.5}
                                step={0.05}
                                value={preferences.volume}
                                onChange={(v) => setPreference('volume', v)}
                                minLabel="Quiet"
                                maxLabel="Loud"
                            />
                        </div>

                        <Divider />

                        <div className={styles.section}>
                            <span className={styles.sectionLabel}>Display</span>
                            <div className={styles.settingRow}>
                                <span className={styles.settingLabel}>Large text mode</span>
                                <Toggle
                                    checked={preferences.largeText}
                                    onChange={(v) => setPreference('largeText', v)}
                                />
                            </div>
                        </div>

                        <Divider />

                        <div className={styles.section}>
                            <span className={styles.sectionLabel}>Data</span>
                            <Button variant="danger" fullWidth onClick={handleClearData}>
                                Clear all my data
                            </Button>
                            <Button variant="ghost" fullWidth onClick={handleExportPDF}>
                                Export results as PDF
                            </Button>
                        </div>

                        <Button variant="ghost" fullWidth onClick={closeSettings}>
                            Close
                        </Button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

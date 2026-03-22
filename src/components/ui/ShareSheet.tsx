import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Copy, Printer, Share2, X } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { NmCard } from './NmCard';
import styles from './ShareSheet.module.css';

export function ShareSheet() {
    const shareSheetOpen = useAppStore((s) => s.shareSheetOpen);
    const closeShareSheet = useAppStore((s) => s.closeShareSheet);
    const goTo = useAppStore((s) => s.goTo);
    const showToast = useAppStore((s) => s.showToast);
    const scores = useAppStore((s) => s.scores);

    const handleEmail = () => {
        closeShareSheet();
        goTo('email');
    };

    const handleCopy = async () => {
        const text = `HearWell Hearing Screening Results\nCombined Score: ${scores.combined}/100\nRating: ${scores.band}\nAudio Score: ${scores.audio}%\nQuestionnaire Score: ${scores.questionnaire}%\n\nThis is a screening tool, not a medical diagnosis.`;
        try {
            await navigator.clipboard.writeText(text);
            showToast('Copied to clipboard! 📋');
        } catch {
            showToast('Could not copy to clipboard');
        }
        closeShareSheet();
    };

    const handlePrint = () => {
        closeShareSheet();
        setTimeout(() => window.print(), 300);
    };

    const handleShare = async () => {
        const shareData = {
            title: 'HearWell Hearing Results',
            text: `My HearWell hearing score: ${scores.combined}/100 (${scores.band}). Try it free at hearwell.app!`,
            url: window.location.href,
        };
        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`);
                showToast('Link copied to clipboard! 🔗');
            }
        } catch {
            /* user cancelled */
        }
        closeShareSheet();
    };

    const options = [
        { icon: Mail, label: 'Email to myself', onClick: handleEmail },
        { icon: Copy, label: 'Copy summary', onClick: handleCopy },
        { icon: Printer, label: 'Print results', onClick: handlePrint },
        { icon: Share2, label: 'Share link', onClick: handleShare },
    ];

    return (
        <AnimatePresence>
            {shareSheetOpen && (
                <motion.div
                    className={styles.overlay}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={closeShareSheet}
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
                        <h3 className={styles.sheetTitle}>Share your results</h3>
                        <div className={styles.optionsList}>
                            {options.map((opt) => {
                                const Icon = opt.icon;
                                return (
                                    <NmCard key={opt.label} padding="md" onClick={opt.onClick} className={styles.optionCard}>
                                        <div className={styles.optionInner}>
                                            <div className={styles.optionOrb}>
                                                <Icon size={20} />
                                            </div>
                                            <span className={styles.optionLabel}>{opt.label}</span>
                                        </div>
                                    </NmCard>
                                );
                            })}
                        </div>
                        <button className={styles.closeBtn} onClick={closeShareSheet} aria-label="Close share sheet">
                            <X size={20} />
                        </button>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

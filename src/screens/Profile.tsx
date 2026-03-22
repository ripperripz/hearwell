import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store/appStore';
import { ProgressBar } from '../components/layout/ProgressBar';
import { ScreenFooter } from '../components/layout/ScreenFooter';
import { NmCard } from '../components/ui/NmCard';
import { Chip } from '../components/ui/Chip';
import { Button } from '../components/ui/Button';
import type { Profile as ProfileType } from '../types';
import styles from './Profile.module.css';

const pageTransition = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] as any },
};

interface ProfileQuestion {
    key: keyof ProfileType;
    label: string;
    options: string[];
}

const profileQuestions: ProfileQuestion[] = [
    { key: 'age', label: 'What is your age range?', options: ['Under 30', '30–45', '46–60', '60+'] },
    { key: 'selfRating', label: 'How would you rate your hearing?', options: ['Excellent', 'Good', 'Fair', 'Poor'] },
    { key: 'noise', label: 'Exposure to loud noise?', options: ['Rarely', 'Sometimes', 'Often', 'Daily'] },
    { key: 'aids', label: 'Do you use hearing aids?', options: ['No', 'Yes - one ear', 'Yes - both ears'] },
    { key: 'family', label: 'Family history of hearing loss?', options: ['No', 'Yes', 'Not sure'] },
];

export function Profile() {
    const profile = useAppStore((s) => s.profile);
    const setProfile = useAppStore((s) => s.setProfile);
    const goTo = useAppStore((s) => s.goTo);

    const answeredCount = profileQuestions.filter((q) => profile[q.key]).length;
    const allAnswered = answeredCount === profileQuestions.length;

    return (
        <motion.div className={styles.profile} {...pageTransition} id="profile-screen">
            <ProgressBar step={1} />
            <div className={styles.profileHeader}>
                <div className={styles.titleRow}>
                    <h2 className={styles.profileTitle}>About You</h2>
                    <span className={styles.completionCounter}>{answeredCount} of {profileQuestions.length} answered</span>
                </div>
                <p className={styles.profileSub}>Help us personalize your screening experience.</p>
            </div>

            {profileQuestions.map((q) => {
                const isAnswered = !!profile[q.key];
                return (
                    <motion.div
                        key={q.key}
                        animate={isAnswered ? { scale: 1.01 } : { scale: 1 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    >
                        <NmCard padding="md" className={styles.questionCard}>
                            <div className={styles.questionLabelRow}>
                                <span className={styles.questionLabel}>{q.label}</span>
                                <AnimatePresence>
                                    {isAnswered && (
                                        <motion.span
                                            className={styles.checkmark}
                                            initial={{ scale: 0, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            exit={{ scale: 0, opacity: 0 }}
                                        >
                                            ✓
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </div>
                            <div className={styles.chipGrid}>
                                {q.options.map((opt) => (
                                    <Chip
                                        key={opt}
                                        label={opt}
                                        selected={profile[q.key] === opt}
                                        onClick={() => setProfile(q.key, opt)}
                                    />
                                ))}
                            </div>
                        </NmCard>
                    </motion.div>
                );
            })}

            <ScreenFooter>
                <Button variant="ghost" onClick={() => goTo('welcome')}>← Back</Button>
                <Button variant="primary" onClick={() => goTo('audio')} disabled={!allAnswered}>
                    Next →
                </Button>
            </ScreenFooter>
        </motion.div>
    );
}

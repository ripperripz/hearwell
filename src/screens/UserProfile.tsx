import { motion } from 'framer-motion';
import { useAppStore } from '../store/appStore';
import { NmCard } from '../components/ui/NmCard';
import { Button } from '../components/ui/Button';
import { Toggle } from '../components/ui/Toggle';
import { AvatarOrb } from '../components/profile/AvatarOrb';
import { ProfileRow } from '../components/profile/ProfileRow';
import { ResultsMiniCard } from '../components/profile/ResultsMiniCard';
import { HistoryChart } from '../components/profile/HistoryChart';
import { OrbIcon } from '../components/ui/OrbIcon';
import styles from './UserProfile.module.css';

const pageTransition: any = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] },
};

export function UserProfile() {
    const storeMode = useAppStore((s) => s.storeMode);
    const answers = useAppStore((s) => s.answers);
    const goTo = useAppStore((s) => s.goTo);

    const preferences = useAppStore((s) => s.preferences) || {
        emailReminders: false,
        retestReminder: false,
        newsletter: false,
    };
    const setPreference = useAppStore((s) => s.setPreference);
    
    // Fallback for missing action if store wasn't updated
    const handleSetPreference = (key: string, val: boolean) => {
        if(setPreference) setPreference(key as any, val);
    };

    return (
        <motion.div className={styles.userProfile} {...pageTransition} id="user-profile-screen">
            {/* Header Section */}
            <NmCard padding="lg" className={styles.headerCard}>
                <div className={styles.settingsOrb}>
                    {/* Settings Modal opener (placeholder for now) */}
                    <OrbIcon size={40} emoji="⚙️" />
                </div>
                <AvatarOrb />
                <h2 className={styles.userName}>Member</h2>
                <div className={styles.memberSince}>Member since 2026</div>
            </NmCard>

            {/* My Results Section */}
            <h3 className={styles.sectionTitle}>My Results</h3>
            <ResultsMiniCard />

            {/* Hearing History Section */}
            <h3 className={styles.sectionTitle}>Hearing History</h3>
            <NmCard padding="md">
                <HistoryChart />
            </NmCard>

            {/* My Profile Section */}
            <h3 className={styles.sectionTitle}>My Profile</h3>
            <NmCard padding="sm" className={styles.profileRowsCard}>
                <div className={styles.cardInnerPadding}>
                    <ProfileRow label="AGE RANGE" value={answers['age-range'] ? "60-69" : "—"} />
                    <ProfileRow label="SELF-RATING" value={answers['self-rating'] ? "Good" : "—"} />
                    <ProfileRow label="NOISE HISTORY" value={answers['noise-history'] ? "Yes" : "—"} />
                </div>
                <div className={styles.updateWrapper}>
                    <Button variant="ghost" fullWidth onClick={() => goTo('profile')} id="update-profile-btn">
                        Update profile
                    </Button>
                </div>
            </NmCard>

            {/* Preferences Section */}
            <h3 className={styles.sectionTitle}>Preferences</h3>
            <NmCard padding="md" className={styles.preferencesCard}>
                <div className={styles.prefRow}>
                    <span>Email reminders</span>
                    <Toggle 
                        checked={preferences.emailReminders} 
                        onChange={(val) => handleSetPreference('emailReminders', val)} 
                    />
                </div>
                <div className={styles.prefRow}>
                    <span>Annual retest reminder</span>
                    <Toggle 
                        checked={preferences.retestReminder} 
                        onChange={(val) => handleSetPreference('retestReminder', val)} 
                    />
                </div>
                <div className={styles.prefRow}>
                    <span>Hearing tips newsletter</span>
                    <Toggle 
                        checked={preferences.newsletter} 
                        onChange={(val) => handleSetPreference('newsletter', val)} 
                    />
                </div>
            </NmCard>

            {/* Store Info Section */}
            {storeMode && (
                <NmCard padding="md" className={styles.storeCard}>
                    <div className={styles.storeBadge}>Store mode active</div>
                    <div className={styles.sessionsToday}>Sessions today: 0</div>
                    <Button variant="ghost" fullWidth id="export-session-btn">
                        Export session data
                    </Button>
                </NmCard>
            )}

            {/* Legal Section */}
            <div className={styles.legalSection}>
                Privacy Policy · Terms · About HearWell
            </div>
        </motion.div>
    );
}

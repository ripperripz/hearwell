import { motion } from 'framer-motion';
import { useAppStore } from '../store/appStore';
import { NmCard } from '../components/ui/NmCard';
import { OrbIcon } from '../components/ui/OrbIcon';
import { Button } from '../components/ui/Button';
import styles from './Welcome.module.css';

const pageTransition = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] as any },
};

export function Welcome() {
    const goTo = useAppStore((s) => s.goTo);

    return (
        <motion.div className={styles.welcome} {...pageTransition} id="welcome-screen">
            <NmCard padding="lg" className={styles.heroCard}>
                <div className={styles.eqBars}>
                    <div className={styles.eqBar} />
                    <div className={styles.eqBar} />
                    <div className={styles.eqBar} />
                    <div className={styles.eqBar} />
                </div>
                
                <div className={styles.orbWrapper}>
                    <span className={styles.pulseRing} />
                    <span className={styles.pulseRing} />
                    <span className={styles.pulseRing} />
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                    >
                        <OrbIcon size={120} emoji="👂" glowing color="var(--primary)" />
                    </motion.div>
                </div>
                <h1 className={styles.heroTitle}>
                    How well are<br />
                    <span className={styles.heroAccent}>you hearing?</span>
                </h1>
                <p className={styles.heroSub}>
                    A quick 5-minute screening to check your hearing health. Clinically validated, free, and completely private.
                </p>
            </NmCard>

            <div className={styles.statsRow}>
                <NmCard padding="sm" className={styles.statCard}>
                    <span className={styles.statValue}>5</span>
                    <span className={styles.statLabel}>Minutes</span>
                </NmCard>
                <NmCard padding="sm" className={styles.statCard}>
                    <span className={styles.statValue}>8</span>
                    <span className={styles.statLabel}>Tone Tests</span>
                </NmCard>
                <NmCard padding="sm" className={styles.statCard}>
                    <span className={styles.statValue}>10</span>
                    <span className={styles.statLabel}>Questions</span>
                </NmCard>
            </div>

            <div className={styles.divider} />

            <div className={styles.actions}>
                <Button variant="primary" fullWidth onClick={() => goTo('profile')} id="start-btn">
                    Start Hearing Screen →
                </Button>
                <Button variant="ghost" fullWidth onClick={() => goTo('edu')} id="learn-btn">
                    Learn about hearing
                </Button>
            </div>

            <div className={styles.howItWorks}>
                <h3 className={styles.howTitle}>How it works</h3>
                <div className={styles.howScroll}>
                    <NmCard padding="sm" className={styles.stepCard}>
                        <div className={styles.stepBadge}>1</div>
                        <span className={styles.stepIcon}>📋</span>
                        <p className={styles.stepText}>Answer 5 quick profile questions</p>
                    </NmCard>
                    <NmCard padding="sm" className={styles.stepCard}>
                        <div className={styles.stepBadge}>2</div>
                        <span className={styles.stepIcon}>🎵</span>
                        <p className={styles.stepText}>Take the 8-tone audio test</p>
                    </NmCard>
                    <NmCard padding="sm" className={styles.stepCard}>
                        <div className={styles.stepBadge}>3</div>
                        <span className={styles.stepIcon}>📊</span>
                        <p className={styles.stepText}>Get your personalised result</p>
                    </NmCard>
                </div>
            </div>
        </motion.div>
    );
}

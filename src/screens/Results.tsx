import { motion } from 'framer-motion';
import { useAppStore } from '../store/appStore';
import { ProgressBar } from '../components/layout/ProgressBar';
import { ScoreGauge } from '../components/results/ScoreGauge';
import { ResultBand } from '../components/results/ResultBand';
import { ScoreBreakdown } from '../components/results/ScoreBreakdown';
import { FrequencyChart } from '../components/results/FrequencyChart';
import { CtaCard } from '../components/results/CtaCard';
import { Button } from '../components/ui/Button';
import { Divider } from '../components/ui/Divider';
import styles from './Results.module.css';

const pageTransition = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] as any },
};

export function Results() {
    const scores = useAppStore((s) => s.scores);
    const audioResults = useAppStore((s) => s.audioResults);
    const goTo = useAppStore((s) => s.goTo);

    return (
        <motion.div className={styles.results} {...pageTransition} id="results-screen">
            <ProgressBar step={4} />
            <h2 className={styles.resultsTitle}>Your Results</h2>
            <p className={styles.resultsSub}>Based on your audio test and questionnaire responses.</p>

            <ScoreGauge score={scores.combined} />
            <ResultBand band={scores.band} />

            <div style={{ padding: '0 16px' }}>
                <Divider />
            </div>

            <ScoreBreakdown scores={scores} />
            <FrequencyChart audioResults={audioResults} />

            <div className={styles.emailBtn}>
                <Button variant="primary" fullWidth onClick={() => goTo('email')} id="email-results-btn">
                    Email My Results 📧
                </Button>
            </div>

            <div style={{ padding: '0 16px' }}>
                <Divider />
            </div>

            <div className={styles.ctaSection}>
                <h3 className={styles.ctaSectionTitle}>Next Steps</h3>
                <CtaCard emoji="📅" title="Book an Appointment" subtitle="Find a hearing specialist near you" />
                <CtaCard emoji="📚" title="Learn More" subtitle="Explore our education hub" onClick={() => goTo('edu')} />
                <CtaCard emoji="🔄" title="Take Test Again" subtitle="Retake the hearing screening" onClick={() => goTo('welcome')} />
            </div>
        </motion.div>
    );
}

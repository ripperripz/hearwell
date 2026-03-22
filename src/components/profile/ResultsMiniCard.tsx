import { useAppStore } from '../../store/appStore';
import { ScoreGauge } from '../results/ScoreGauge';
import { OrbIcon } from '../ui/OrbIcon';
import { Button } from '../ui/Button';
import { NmCard } from '../ui/NmCard';
import styles from './ResultsMiniCard.module.css';

export function ResultsMiniCard() {
    const scores = useAppStore((s) => s.scores);
    const goTo = useAppStore((s) => s.goTo);
    const hasResults = scores.combined > 0;

    if (!hasResults) {
        return (
            <NmCard padding="lg" className={styles.emptyCard}>
                <OrbIcon size={56} emoji="📊" />
                <h3 className={styles.emptyTitle}>No results yet</h3>
                <Button variant="primary" onClick={() => goTo('welcome')}>
                    Take the hearing screen →
                </Button>
            </NmCard>
        );
    }

    return (
        <NmCard padding="md" className={styles.miniCard}>
            <div className={styles.miniGauge}>
                <ScoreGauge score={scores.combined} animated={false} />
            </div>
            <div className={styles.miniInfo}>
                <span className={styles.bandDot} style={{ background: scores.band === 'normal' ? 'var(--success)' : scores.band === 'mild' ? 'var(--warning)' : scores.band === 'moderate' ? 'var(--orange)' : 'var(--danger)' }} />
                <span className={styles.bandText}>{scores.band.charAt(0).toUpperCase() + scores.band.slice(1)} Hearing</span>
            </div>
            <Button variant="ghost" onClick={() => goTo('results')}>
                View full results →
            </Button>
        </NmCard>
    );
}

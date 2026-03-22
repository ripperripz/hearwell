import type { Scores } from '../../types';
import styles from './ScoreBreakdown.module.css';

interface ScoreBreakdownProps {
    scores: Scores;
}

export function ScoreBreakdown({ scores }: ScoreBreakdownProps) {
    return (
        <div className={styles.breakdown} id="score-breakdown">
            <div className={styles.card}>
                <span className={styles.cardLabel}>Audio Test</span>
                <span className={styles.cardValue}>
                    {scores.audio}<span className={styles.cardUnit}>%</span>
                </span>
            </div>
            <div className={styles.card}>
                <span className={styles.cardLabel}>Questionnaire</span>
                <span className={styles.cardValue}>
                    {scores.questionnaire}<span className={styles.cardUnit}>%</span>
                </span>
            </div>
        </div>
    );
}

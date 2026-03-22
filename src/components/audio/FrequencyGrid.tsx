import type { AudioResults, ToneTest } from '../../types';
import styles from './FrequencyGrid.module.css';

interface FrequencyGridProps {
    audioResults: AudioResults;
    currentTest: ToneTest | null;
}

const freqs = [500, 1000, 2000, 4000] as const;

export function FrequencyGrid({ audioResults, currentTest }: FrequencyGridProps) {
    const renderCell = (ear: 'left' | 'right', freq: number) => {
        const key = `${ear}-${freq}`;
        const result = audioResults[key];
        const isCurrent = currentTest?.ear === ear && currentTest?.freq === freq;

        let statusEmoji = '⏳';
        let statusClass = styles.pending;
        if (result === true) { statusEmoji = '✓'; statusClass = styles.heard; }
        else if (result === false) { statusEmoji = '✗'; statusClass = styles.missed; }

        return (
            <div
                key={key}
                className={`${styles.cell} ${isCurrent ? styles.cellActive : ''}`}
            >
                <span className={styles.cellFreq}>{freq}Hz</span>
                <span className={`${styles.cellStatus} ${statusClass}`}>{statusEmoji}</span>
            </div>
        );
    };

    return (
        <div className={styles.grid} id="frequency-grid">
            <div className={styles.column}>
                <span className={`${styles.columnLabel} ${styles.leftLabel}`}>Left Ear</span>
                {freqs.map((f) => renderCell('left', f))}
            </div>
            <div className={styles.column}>
                <span className={`${styles.columnLabel} ${styles.rightLabel}`}>Right Ear</span>
                {freqs.map((f) => renderCell('right', f))}
            </div>
        </div>
    );
}

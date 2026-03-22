import type { Band } from '../../types';
import { thresholds } from '../../data/thresholds';
import { OrbIcon } from '../ui/OrbIcon';
import styles from './ResultBand.module.css';

interface ResultBandProps {
    band: Band;
}

const bandEmojis: Record<Band, string> = {
    normal: '✅',
    mild: '⚠️',
    moderate: '🔶',
    severe: '🔴',
};

export function ResultBand({ band }: ResultBandProps) {
    const config = thresholds[band];

    return (
        <div
            className={styles.resultBand}
            style={{ '--band-color': config.color } as React.CSSProperties}
            id="result-band"
        >
            <OrbIcon size={48} emoji={bandEmojis[band]} color={config.color} />
            <div className={styles.bandContent}>
                <span className={styles.bandLabel}>{config.label}</span>
                <p className={styles.bandDescription}>{config.description}</p>
            </div>
        </div>
    );
}

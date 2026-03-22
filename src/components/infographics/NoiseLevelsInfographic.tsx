import { motion } from 'framer-motion';
import styles from './Infographics.module.css';

const sounds = [
    { label: 'Whisper', db: 30, color: 'var(--success)' },
    { label: 'Talk', db: 60, color: 'var(--success)' },
    { label: 'Traffic', db: 80, color: 'var(--warning)' },
    { label: 'Concert', db: 110, color: 'var(--danger)' },
    { label: 'Jet', db: 130, color: 'var(--danger)' },
];

export function NoiseLevelsInfographic() {
    const dangerStart = (85 / 140) * 100;

    return (
        <div className={styles.infographic} aria-label="Noise level scale showing safe and dangerous decibel levels">
            <div className={styles.scaleNumbers}>
                <span>0 dB</span>
                <span>85 dB (danger)</span>
                <span>140 dB</span>
            </div>
            <div className={styles.scaleContainer}>
                <div className={styles.scaleTrack}>
                    <div className={styles.scaleDanger} style={{ width: `${100 - dangerStart}%` }} />
                </div>
                {sounds.map((s, i) => (
                    <motion.div
                        key={s.label}
                        className={styles.scaleDot}
                        style={{ left: `${(s.db / 140) * 100}%` }}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.3 + i * 0.15, type: 'spring', stiffness: 300 }}
                    >
                        <div className={styles.scaleDotInner} style={{ background: s.color }} />
                        <span className={styles.scaleLabel}>{s.label}<br />{s.db} dB</span>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}

import { motion } from 'framer-motion';
import styles from './ScoreGauge.module.css';

interface ScoreGaugeProps {
    score: number;
    animated?: boolean;
}

export function ScoreGauge({ score, animated = true }: ScoreGaugeProps) {
    const radius = 100;
    const cx = 130;
    const cy = 130;
    const arcLength = Math.PI * radius;
    const offset = arcLength - (score / 100) * arcLength;

    // Calculate needle position
    const angle = Math.PI - (score / 100) * Math.PI;
    const needleX = cx + radius * Math.cos(angle);
    const needleY = cy - radius * Math.sin(angle);

    const getColor = () => {
        if (score >= 80) return 'var(--success)';
        if (score >= 65) return 'var(--warning)';
        if (score >= 50) return 'var(--orange)';
        return 'var(--danger)';
    };

    return (
        <div className={styles.gaugeContainer} id="score-gauge">
            <svg width="260" height="150" viewBox="0 0 260 160">
                {/* Background arc */}
                <path
                    d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
                    fill="none"
                    stroke="var(--dark)"
                    strokeWidth="14"
                    strokeLinecap="round"
                />
                {/* Score arc */}
                <motion.path
                    d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
                    fill="none"
                    stroke={getColor()}
                    strokeWidth="14"
                    strokeLinecap="round"
                    strokeDasharray={arcLength}
                    initial={animated ? { strokeDashoffset: arcLength } : { strokeDashoffset: offset }}
                    animate={{ strokeDashoffset: offset }}
                    transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] as any, delay: 0.3 }}
                />
                {/* Needle dot */}
                <motion.circle
                    r="8"
                    fill={getColor()}
                    initial={animated ? { cx: cx - radius, cy: cy } : { cx: needleX, cy: needleY }}
                    animate={{ cx: needleX, cy: needleY }}
                    transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] as any, delay: 0.3 }}
                    style={{ filter: `drop-shadow(0 0 6px ${getColor()})` }}
                />
                {/* Score labels */}
                <text x={cx - radius - 5} y={cy + 22} textAnchor="middle" fill="var(--muted)" fontSize="11" fontFamily="var(--font-mono)">0</text>
                <text x={cx + radius + 5} y={cy + 22} textAnchor="middle" fill="var(--muted)" fontSize="11" fontFamily="var(--font-mono)">100</text>
            </svg>
            <motion.span
                className={styles.scoreValue}
                initial={animated ? { opacity: 0 } : { opacity: 1 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.5 }}
            >
                {score}
            </motion.span>
            <span className={styles.gaugeLabel}>combined score</span>
        </div>
    );
}

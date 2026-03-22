import { motion } from 'framer-motion';
import styles from './Infographics.module.css';

export function CognitiveHealthInfographic() {
    return (
        <div className={styles.infographic} aria-label="Brain activity comparison between untreated and treated hearing loss">
            <div className={styles.brainContainer}>
                {/* Untreated brain */}
                <div>
                    <svg width="100" height="100" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="38" fill="none" stroke="var(--dark2)" strokeWidth="2" />
                        <path d="M 50 15 Q 65 25, 60 45 Q 55 60, 50 50 Q 45 40, 40 55 Q 35 70, 50 85" fill="none" stroke="var(--dark2)" strokeWidth="1.5" opacity="0.5" />
                        <circle cx="50" cy="50" r="4" fill="var(--dark2)" opacity="0.4" />
                    </svg>
                    <p className={styles.brainLabel}>Untreated</p>
                </div>
                {/* Treated brain */}
                <div>
                    <svg width="100" height="100" viewBox="0 0 100 100">
                        <motion.circle
                            cx="50"
                            cy="50"
                            r="42"
                            fill="none"
                            stroke="var(--primary)"
                            strokeWidth="1"
                            opacity="0.2"
                            animate={{ r: [40, 44, 40], opacity: [0.1, 0.3, 0.1] }}
                            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                        />
                        <circle cx="50" cy="50" r="38" fill="none" stroke="var(--primary)" strokeWidth="2.5" />
                        <path d="M 50 15 Q 65 25, 60 45 Q 55 60, 50 50 Q 45 40, 40 55 Q 35 70, 50 85" fill="none" stroke="var(--primary)" strokeWidth="1.5" opacity="0.7" />
                        <motion.circle
                            cx="50"
                            cy="50"
                            r="6"
                            fill="var(--primary)"
                            opacity="0.6"
                            animate={{ opacity: [0.3, 0.8, 0.3] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
                        />
                        {/* Neural activity dots */}
                        {[
                            { cx: 35, cy: 35 },
                            { cx: 65, cy: 35 },
                            { cx: 38, cy: 65 },
                            { cx: 62, cy: 62 },
                        ].map((dot, i) => (
                            <motion.circle
                                key={i}
                                cx={dot.cx}
                                cy={dot.cy}
                                r="2.5"
                                fill="var(--primary)"
                                animate={{ opacity: [0.2, 0.8, 0.2] }}
                                transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.3 }}
                            />
                        ))}
                    </svg>
                    <p className={styles.brainLabel}>Treated ✓</p>
                </div>
            </div>
        </div>
    );
}

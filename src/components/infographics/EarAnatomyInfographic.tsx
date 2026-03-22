import { motion } from 'framer-motion';
import styles from './Infographics.module.css';

export function EarAnatomyInfographic() {
    return (
        <div className={styles.infographic} aria-label="Ear anatomy diagram showing sound path">
            <svg viewBox="0 0 320 180" width="100%" height="180">
                {/* Outer ear */}
                <motion.path
                    d="M 30 90 Q 30 40, 60 35 Q 90 30, 95 60 Q 100 80, 90 90"
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                />
                <motion.path
                    d="M 30 90 Q 30 140, 60 145 Q 80 148, 90 130 Q 95 120, 90 90"
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                />
                {/* Ear canal */}
                <motion.rect
                    x="95" y="80" width="60" height="20" rx="6"
                    fill="none"
                    stroke="var(--dark2)"
                    strokeWidth="2"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    style={{ transformOrigin: '95px 90px' }}
                />
                {/* Eardrum */}
                <motion.ellipse
                    cx="168" cy="90" rx="3" ry="18"
                    fill="var(--primary)"
                    opacity="0.6"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ duration: 0.3, delay: 0.8 }}
                />
                {/* Ossicles */}
                <motion.circle cx="185" cy="82" r="4" fill="var(--warning)" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1 }} />
                <motion.circle cx="198" cy="78" r="3.5" fill="var(--warning)" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.1 }} />
                <motion.circle cx="210" cy="82" r="3" fill="var(--warning)" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.2 }} />
                <motion.line x1="185" y1="82" x2="198" y2="78" stroke="var(--warning)" strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1 }} />
                <motion.line x1="198" y1="78" x2="210" y2="82" stroke="var(--warning)" strokeWidth="1.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 1.1 }} />
                {/* Cochlea */}
                <motion.path
                    d="M 225 85 Q 240 60, 260 70 Q 280 80, 270 100 Q 260 115, 245 105 Q 235 95, 245 88"
                    fill="none"
                    stroke="var(--primary)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, delay: 1.3 }}
                />
                {/* Sound waves */}
                {[0, 1, 2].map((i) => (
                    <motion.path
                        key={i}
                        d={`M ${12 + i * 8} 75 Q ${16 + i * 8} 90, ${12 + i * 8} 105`}
                        fill="none"
                        stroke="var(--primary)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        opacity={0.4 - i * 0.1}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 0.4 - i * 0.1, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5, delay: i * 0.3 }}
                    />
                ))}
                {/* Labels */}
                <text x="50" y="170" fill="var(--muted)" fontSize="9" fontFamily="var(--font-mono)" textAnchor="middle">Outer Ear</text>
                <text x="125" y="170" fill="var(--muted)" fontSize="9" fontFamily="var(--font-mono)" textAnchor="middle">Ear Canal</text>
                <text x="195" y="170" fill="var(--muted)" fontSize="9" fontFamily="var(--font-mono)" textAnchor="middle">Ossicles</text>
                <text x="255" y="170" fill="var(--muted)" fontSize="9" fontFamily="var(--font-mono)" textAnchor="middle">Cochlea</text>
            </svg>
        </div>
    );
}

import styles from './Infographics.module.css';

const aidStyles = [
    { name: 'ITC', desc: 'In-the-Canal', shape: 'Fits partly in ear canal' },
    { name: 'BTE', desc: 'Behind-the-Ear', shape: 'Sits behind the ear' },
    { name: 'RIC', desc: 'Receiver-in-Canal', shape: 'Speaker in ear canal' },
    { name: 'IIC', desc: 'Invisible-in-Canal', shape: 'Nearly invisible' },
];

export function HearingAidStylesInfographic() {
    return (
        <div className={styles.infographic} aria-label="Four hearing aid styles comparison">
            <div className={styles.styleGrid}>
                {aidStyles.map((s) => (
                    <div key={s.name} className={styles.styleCard}>
                        <svg width="40" height="40" viewBox="0 0 40 40">
                            {s.name === 'ITC' && (
                                <>
                                    <circle cx="20" cy="20" r="14" fill="none" stroke="var(--primary)" strokeWidth="2" />
                                    <circle cx="20" cy="20" r="6" fill="var(--primary)" opacity="0.3" />
                                </>
                            )}
                            {s.name === 'BTE' && (
                                <>
                                    <path d="M 15 8 Q 10 8, 10 14 L 10 28 Q 10 32, 14 32" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" />
                                    <rect x="14" y="28" width="12" height="6" rx="3" fill="var(--primary)" opacity="0.3" />
                                </>
                            )}
                            {s.name === 'RIC' && (
                                <>
                                    <path d="M 14 8 Q 10 8, 10 14 L 10 22" fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" />
                                    <line x1="10" y1="22" x2="22" y2="32" stroke="var(--primary)" strokeWidth="1.5" strokeDasharray="2 2" />
                                    <circle cx="22" cy="32" r="4" fill="var(--primary)" opacity="0.3" />
                                </>
                            )}
                            {s.name === 'IIC' && (
                                <>
                                    <circle cx="20" cy="20" r="16" fill="none" stroke="var(--dark2)" strokeWidth="1.5" strokeDasharray="3 3" />
                                    <circle cx="20" cy="20" r="4" fill="var(--primary)" opacity="0.4" />
                                </>
                            )}
                        </svg>
                        <span className={styles.styleName}>{s.name}</span>
                        <span className={styles.styleDesc}>{s.desc}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

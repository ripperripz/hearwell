import { motion } from 'framer-motion';
import { useAppStore } from '../../store/appStore';
import styles from './Infographics.module.css';

const decades = [
    { label: '50s', ability: 85 },
    { label: '60s', ability: 70 },
    { label: '70s', ability: 52 },
    { label: '80s', ability: 35 },
];

export function HearingByAgeInfographic() {
    const profile = useAppStore((s) => s.profile);
    const userAge = profile.age || '';

    const getHighlight = (label: string) => {
        if (userAge.includes('46') || userAge.includes('Under')) return false;
        if (label === '50s' && userAge.includes('60')) return false;
        if (label === '60s' && (userAge.includes('60') || userAge === '60+')) return true;
        if (label === '50s' && userAge.includes('46')) return true;
        return false;
    };

    return (
        <div className={styles.infographic} aria-label="Hearing ability by age decade chart">
            <div className={styles.barChart}>
                {decades.map((d, i) => (
                    <div key={d.label} className={styles.barGroup}>
                        <span className={styles.barValue}>{d.ability}%</span>
                        <motion.div
                            className={`${styles.bar} ${getHighlight(d.label) ? styles.barHighlight : ''}`}
                            initial={{ height: 0 }}
                            animate={{ height: `${d.ability}%` }}
                            transition={{ duration: 0.6, delay: i * 0.15, ease: [0.4, 0, 0.2, 1] as any }}
                        />
                        <span className={styles.barLabel}>{d.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

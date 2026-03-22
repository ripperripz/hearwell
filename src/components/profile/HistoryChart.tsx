import { NmCard } from '../ui/NmCard';
import styles from './HistoryChart.module.css';

export function HistoryChart() {
    return (
        <NmCard padding="md" className={styles.historyCard}>
            <h4 className={styles.historyTitle}>Hearing History</h4>
            <div className={styles.chartArea}>
                <svg viewBox="0 0 280 100" width="100%" height="100">
                    {/* Pressed inset background */}
                    <rect x="0" y="0" width="280" height="100" rx="12" fill="var(--bg)" />
                    {/* Grid lines */}
                    {[25, 50, 75].map((y) => (
                        <line key={y} x1="20" y1={y} x2="260" y2={y} stroke="var(--dark)" strokeWidth="0.5" strokeDasharray="4 4" />
                    ))}
                    {/* Ghost data points */}
                    <circle cx="60" cy="35" r="6" fill="var(--dark2)" opacity="0.3" />
                    <circle cx="140" cy="45" r="6" fill="var(--dark2)" opacity="0.3" />
                    <circle cx="220" cy="40" r="6" fill="var(--dark2)" opacity="0.3" />
                    <line x1="60" y1="35" x2="140" y2="45" stroke="var(--dark2)" strokeWidth="1.5" opacity="0.2" strokeDasharray="4 4" />
                    <line x1="140" y1="45" x2="220" y2="40" stroke="var(--dark2)" strokeWidth="1.5" opacity="0.2" strokeDasharray="4 4" />
                </svg>
            </div>
            <p className={styles.historyLabel}>Track your hearing over time</p>
            <span className={styles.comingSoon}>Test history coming soon</span>
        </NmCard>
    );
}

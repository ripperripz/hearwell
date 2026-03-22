import styles from './ProgressBar.module.css';

interface ProgressBarProps {
    step: number;
    total?: number;
}


export function ProgressBar({ step, total = 4 }: ProgressBarProps) {
    return (
        <div className={styles.progressBar} id="progress-bar">
            <span className={styles.stepLabel}>
                {step}/{total}
            </span>
            {Array.from({ length: total }).map((_, i) => {
                const pct = i < step - 1 ? 100 : i === step - 1 ? 100 : 0;
                return (
                    <div key={i} className={styles.step}>
                        <div
                            className={styles.stepFill}
                            style={{ width: `${pct}%` }}
                        />
                    </div>
                );
            })}
        </div>
    );
}

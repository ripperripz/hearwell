import styles from './ProfileRow.module.css';

interface ProfileRowProps {
    label: string;
    value?: string;
}

export function ProfileRow({ label, value }: ProfileRowProps) {
    return (
        <div className={styles.profileRow}>
            <span className={styles.rowLabel}>{label}</span>
            <span className={`${styles.rowValue} ${!value ? styles.rowValueEmpty : ''}`}>
                {value || '—'}
            </span>
        </div>
    );
}

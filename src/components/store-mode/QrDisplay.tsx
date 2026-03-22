import styles from './QrDisplay.module.css';

export function QrDisplay() {
    return (
        <div className={styles.qrContainer} id="qr-display">
            <div className={styles.qrBox}>📱</div>
            <span className={styles.qrLabel}>
                Scan to view results on your device
            </span>
        </div>
    );
}

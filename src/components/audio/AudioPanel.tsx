import type { ReactNode } from 'react';
import type { Ear } from '../../types';
import styles from './AudioPanel.module.css';

interface AudioPanelProps {
    freq: number;
    ear: Ear;
    children: ReactNode;
}

export function AudioPanel({ freq, ear, children }: AudioPanelProps) {
    return (
        <div className={styles.audioPanel} id="audio-panel">
            <div className={styles.infoRow}>
                <span className={styles.freqDisplay}>
                    {freq}<span className={styles.freqUnit}>Hz</span>
                </span>
                <div className={styles.earBadge}>
                    <span className={`${styles.earDot} ${ear === 'left' ? styles.leftDot : styles.rightDot}`} />
                    {ear === 'left' ? 'Left Ear' : 'Right Ear'}
                </div>
            </div>
            {children}
            <p className={styles.instruction}>Press and hold while you hear the tone</p>
        </div>
    );
}

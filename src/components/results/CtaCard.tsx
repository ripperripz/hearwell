import { ChevronRight } from 'lucide-react';
import { OrbIcon } from '../ui/OrbIcon';
import styles from './CtaCard.module.css';

interface CtaCardProps {
    emoji: string;
    title: string;
    subtitle: string;
    onClick?: () => void;
}

export function CtaCard({ emoji, title, subtitle, onClick }: CtaCardProps) {
    return (
        <div className={styles.ctaCard} onClick={onClick}>
            <OrbIcon size={44} emoji={emoji} />
            <div className={styles.ctaContent}>
                <span className={styles.ctaTitle}>{title}</span>
                <span className={styles.ctaSubtitle}>{subtitle}</span>
            </div>
            <ChevronRight size={20} className={styles.ctaArrow} />
        </div>
    );
}

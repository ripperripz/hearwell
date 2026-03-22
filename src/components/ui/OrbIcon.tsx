import styles from './OrbIcon.module.css';

interface OrbIconProps {
    size: number;
    emoji: string;
    glowing?: boolean;
    color?: string;
}

export function OrbIcon({ size, emoji, glowing = false, color = 'var(--primary)' }: OrbIconProps) {
    return (
        <div
            className={`${styles.orbIcon} ${glowing ? styles.glowing : ''}`}
            style={{
                width: size,
                height: size,
                fontSize: size * 0.45,
                '--glow-color': color,
            } as React.CSSProperties}
        >
            {emoji}
        </div>
    );
}

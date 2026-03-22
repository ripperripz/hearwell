import styles from './AvatarOrb.module.css';

interface AvatarOrbProps {
    name?: string;
}

export function AvatarOrb({ name }: AvatarOrbProps) {
    const getInitials = () => {
        if (!name || !name.trim()) return 'HW';
        const parts = name.trim().split(/\s+/);
        if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
        return parts[0].slice(0, 2).toUpperCase();
    };

    return (
        <div className={styles.avatarOrb} aria-label={`Avatar for ${name || 'HearWell user'}`}>
            {getInitials()}
        </div>
    );
}

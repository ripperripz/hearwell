import styles from './Skeleton.module.css';

interface SkeletonProps {
    width?: string | number;
    height?: string | number;
    circle?: boolean;
    className?: string;
}

export function Skeleton({ width = '100%', height = 14, circle = false, className = '' }: SkeletonProps) {
    return (
        <div
            className={`${styles.skeleton} ${circle ? styles.skeletonCircle : styles.skeletonLine} ${className}`}
            style={{
                width: typeof width === 'number' ? `${width}px` : width,
                height: typeof height === 'number' ? `${height}px` : height,
            }}
        />
    );
}

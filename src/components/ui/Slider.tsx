import { useRef, useCallback } from 'react';
import styles from './Slider.module.css';

interface SliderProps {
    min: number;
    max: number;
    step: number;
    value: number;
    onChange: (value: number) => void;
    minLabel?: string;
    maxLabel?: string;
    id?: string;
}

export function Slider({ min, max, step, value, onChange, minLabel, maxLabel, id }: SliderProps) {
    const trackRef = useRef<HTMLDivElement>(null);

    const handleMove = useCallback(
        (clientX: number) => {
            const track = trackRef.current;
            if (!track) return;
            const rect = track.getBoundingClientRect();
            const pct = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
            const raw = min + pct * (max - min);
            const stepped = Math.round(raw / step) * step;
            onChange(Math.max(min, Math.min(max, stepped)));
        },
        [min, max, step, onChange]
    );

    const handleMouseDown = useCallback(
        (e: React.MouseEvent) => {
            handleMove(e.clientX);
            const onMouseMove = (ev: MouseEvent) => handleMove(ev.clientX);
            const onMouseUp = () => {
                window.removeEventListener('mousemove', onMouseMove);
                window.removeEventListener('mouseup', onMouseUp);
            };
            window.addEventListener('mousemove', onMouseMove);
            window.addEventListener('mouseup', onMouseUp);
        },
        [handleMove]
    );

    const handleTouchStart = useCallback(
        (e: React.TouchEvent) => {
            handleMove(e.touches[0].clientX);
            const onTouchMove = (ev: TouchEvent) => handleMove(ev.touches[0].clientX);
            const onTouchEnd = () => {
                window.removeEventListener('touchmove', onTouchMove);
                window.removeEventListener('touchend', onTouchEnd);
            };
            window.addEventListener('touchmove', onTouchMove);
            window.addEventListener('touchend', onTouchEnd);
        },
        [handleMove]
    );

    const pct = ((value - min) / (max - min)) * 100;

    return (
        <div className={styles.sliderContainer} id={id}>
            <div
                className={styles.track}
                ref={trackRef}
                onMouseDown={handleMouseDown}
                onTouchStart={handleTouchStart}
            >
                <div className={styles.fill} style={{ width: `${pct}%` }} />
                <div className={styles.thumbSlider} style={{ left: `${pct}%` }} />
            </div>
            {(minLabel || maxLabel) && (
                <div className={styles.sliderLabels}>
                    <span>{minLabel}</span>
                    <span>{maxLabel}</span>
                </div>
            )}
        </div>
    );
}

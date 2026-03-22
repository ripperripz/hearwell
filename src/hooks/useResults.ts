import { useCallback } from 'react';
import { useAppStore } from '../store/appStore';
import type { Band } from '../types';

export function useResults() {
    const audioResults = useAppStore((s) => s.audioResults);
    const answers = useAppStore((s) => s.answers);

    const calculate = useCallback(() => {
        const heardCount = Object.values(audioResults).filter(Boolean).length;
        const audioScore = (heardCount / 8) * 100;
        const qRaw = Object.values(answers).reduce((sum, v) => sum + v, 0);
        const qScore = 100 - (qRaw / 40) * 100;
        const combined = Math.round(audioScore * 0.6 + qScore * 0.4);
        let band: Band = 'severe';
        if (combined >= 80) band = 'normal';
        else if (combined >= 65) band = 'mild';
        else if (combined >= 50) band = 'moderate';
        return { audio: Math.round(audioScore), questionnaire: Math.round(qScore), combined, band };
    }, [audioResults, answers]);

    return { calculate };
}

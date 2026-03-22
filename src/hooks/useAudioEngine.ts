import { useRef, useCallback, useState } from 'react';
import type { Ear } from '../types';

export function useAudioEngine() {
    const ctxRef = useRef<AudioContext | null>(null);
    const oscRef = useRef<OscillatorNode | null>(null);
    const gainRef = useRef<GainNode | null>(null);
    const startTimeRef = useRef<number>(0);
    const [isPlaying, setIsPlaying] = useState(false);

    const getCtx = useCallback(() => {
        if (!ctxRef.current) {
            ctxRef.current = new AudioContext();
        }
        return ctxRef.current;
    }, []);

    const startTone = useCallback(
        (freq: number, ear: Ear) => {
            const ctx = getCtx();
            if (ctx.state === 'suspended') ctx.resume();

            const oscillator = ctx.createOscillator();
            const gain = ctx.createGain();
            const panner = ctx.createStereoPanner();

            oscillator.type = 'sine';
            oscillator.frequency.value = freq;
            panner.pan.value = ear === 'left' ? -1 : 1;
            gain.gain.setValueAtTime(0, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.05);

            oscillator.connect(gain);
            gain.connect(panner);
            panner.connect(ctx.destination);

            oscillator.start();
            oscRef.current = oscillator;
            gainRef.current = gain;
            startTimeRef.current = Date.now();
            setIsPlaying(true);
        },
        [getCtx]
    );

    const stopTone = useCallback((): boolean => {
        const ctx = ctxRef.current;
        const osc = oscRef.current;
        const gain = gainRef.current;
        const duration = Date.now() - startTimeRef.current;

        if (ctx && gain && osc) {
            gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.05);
            setTimeout(() => {
                try { osc.stop(); } catch { /* already stopped */ }
            }, 80);
        }

        oscRef.current = null;
        gainRef.current = null;
        setIsPlaying(false);

        return duration > 300;
    }, []);

    return { startTone, stopTone, isPlaying };
}

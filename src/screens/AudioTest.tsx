import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store/appStore';
import { useAudioEngine } from '../hooks/useAudioEngine';
import { ProgressBar } from '../components/layout/ProgressBar';
import { ScreenFooter } from '../components/layout/ScreenFooter';
import { AudioPanel } from '../components/audio/AudioPanel';
import { ToneButton } from '../components/audio/ToneButton';
import { FrequencyGrid } from '../components/audio/FrequencyGrid';
import { Button } from '../components/ui/Button';
import { OrbIcon } from '../components/ui/OrbIcon';
import type { ToneTest } from '../types';
import styles from './AudioTest.module.css';

const pageTransition = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] as any },
};

const testSequence: ToneTest[] = [
    { ear: 'left', freq: 500 },
    { ear: 'left', freq: 1000 },
    { ear: 'left', freq: 2000 },
    { ear: 'left', freq: 4000 },
    { ear: 'right', freq: 500 },
    { ear: 'right', freq: 1000 },
    { ear: 'right', freq: 2000 },
    { ear: 'right', freq: 4000 },
];

export function AudioTest() {
    const audioResults = useAppStore((s) => s.audioResults);
    const setAudioResult = useAppStore((s) => s.setAudioResult);
    const goTo = useAppStore((s) => s.goTo);
    const { startTone, stopTone, isPlaying } = useAudioEngine();
    const [testIndex, setTestIndex] = useState(0);
    const [meterLevel, setMeterLevel] = useState(0);
    const [justFinished, setJustFinished] = useState(false);

    const isComplete = testIndex >= testSequence.length;
    const currentTest = isComplete ? null : testSequence[testIndex];

    useEffect(() => {
        if (isPlaying) {
            const interval = setInterval(() => {
                setMeterLevel(Math.floor(Math.random() * 5) + 1);
            }, 100);
            return () => clearInterval(interval);
        } else {
            setMeterLevel(0);
        }
    }, [isPlaying]);

    useEffect(() => {
        if (isComplete) {
            setJustFinished(true);
            const timer = setTimeout(() => setJustFinished(false), 1000);
            return () => clearTimeout(timer);
        }
    }, [isComplete]);

    const handlePress = useCallback(() => {
        if (currentTest) {
            startTone(currentTest.freq, currentTest.ear);
        }
    }, [currentTest, startTone]);

    const handleRelease = useCallback(() => {
        const heard = stopTone();
        if (currentTest) {
            const key = `${currentTest.ear}-${currentTest.freq}`;
            setAudioResult(key, heard);
            setTestIndex((prev) => prev + 1);
        }
    }, [currentTest, stopTone, setAudioResult]);

    const handleSkip = useCallback(() => {
        if (isPlaying) stopTone();
        if (currentTest) {
            const key = `${currentTest.ear}-${currentTest.freq}`;
            setAudioResult(key, false);
            setTestIndex((prev) => prev + 1);
        }
    }, [currentTest, isPlaying, stopTone, setAudioResult]);

    return (
        <motion.div className={styles.audioTest} {...pageTransition} id="audio-test-screen">
            <ProgressBar step={2} />
            <h2 className={styles.audioTitle}>Audio Test</h2>
            <p className={styles.audioSub}>Use headphones for the most accurate results.</p>

            <div className={styles.earDiagram}>
                <div className={`${styles.earIcon} ${currentTest?.ear === 'left' ? styles.earIconActive : ''}`}>
                    L
                </div>
                <div className={`${styles.earIcon} ${currentTest?.ear === 'right' ? styles.earIconActive : ''}`}>
                    R
                </div>
            </div>

            <AnimatePresence mode="wait">
                {!isComplete && currentTest ? (
                    <motion.div
                        key="test-panel"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className={styles.playArea}
                    >
                        <p className={styles.testProgress}>
                            Test {testIndex + 1} of {testSequence.length}
                        </p>
                        <AudioPanel freq={currentTest.freq} ear={currentTest.ear}>
                            <ToneButton isPlaying={isPlaying} onPress={handlePress} onRelease={handleRelease} />
                        </AudioPanel>
                        
                        <div className={styles.volumeMeter}>
                            {[1, 2, 3, 4, 5].map((lvl) => (
                                <div
                                    key={lvl}
                                    className={`${styles.meterBar} ${meterLevel >= lvl ? styles.meterBarActive : ''}`}
                                />
                            ))}
                        </div>

                        <button className={styles.skipLink} onClick={handleSkip}>
                            Can't hear this tone?
                        </button>
                    </motion.div>
                ) : (
                    <motion.div
                        key="complete-panel"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`${styles.completeMessage} ${justFinished ? styles.panelPulse : ''}`}
                    >
                        <OrbIcon size={80} emoji="✅" glowing color="var(--success)" />
                        <h3 className={styles.completeTitle}>Test complete! ✓</h3>
                        <p className={styles.completeSub}>
                            You heard {Object.values(audioResults).filter(Boolean).length} out of 8 tones. Let's continue to the questionnaire.
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>

            <FrequencyGrid audioResults={audioResults} currentTest={currentTest} />

            <ScreenFooter>
                <Button variant="ghost" onClick={() => goTo('profile')}>← Back</Button>
                <Button variant="primary" onClick={() => goTo('questionnaire')} disabled={!isComplete}>
                    Next →
                </Button>
            </ScreenFooter>
        </motion.div>
    );
}

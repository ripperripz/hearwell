import { motion } from 'framer-motion';
import { useAppStore } from '../store/appStore';
import { questions } from '../data/questions';
import { ProgressBar } from '../components/layout/ProgressBar';
import { ScreenFooter } from '../components/layout/ScreenFooter';
import { NmCard } from '../components/ui/NmCard';
import { Button } from '../components/ui/Button';
import styles from './Questionnaire.module.css';

const pageTransition = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] as any },
};

export function Questionnaire() {
    const answers = useAppStore((s) => s.answers);
    const setAnswer = useAppStore((s) => s.setAnswer);
    const calculateScores = useAppStore((s) => s.calculateScores);
    const goTo = useAppStore((s) => s.goTo);

    const allAnswered = questions.every((q) => answers[q.id] !== undefined);

    const handleSeeResults = () => {
        calculateScores();
        goTo('results');
    };

    return (
        <motion.div className={styles.questionnaire} {...pageTransition} id="questionnaire-screen">
            <ProgressBar step={3} />
            <h2 className={styles.qTitle}>Questionnaire</h2>
            <p className={styles.qSub}>
                Answer these 10 questions about your hearing experiences.
            </p>

            {questions.map((q, i) => (
                <NmCard key={q.id} padding="md" className={styles.questionCard}>
                    <span className={styles.questionNumber}>Question {i + 1}</span>
                    <p className={styles.questionText}>{q.text}</p>
                    <div className={styles.answerRow}>
                        {q.options.map((opt) => (
                            <Button
                                key={opt.label}
                                variant={answers[q.id] === opt.score ? 'primary' : 'ghost'}
                                onClick={() => setAnswer(q.id, opt.score)}
                            >
                                {opt.label}
                            </Button>
                        ))}
                    </div>
                </NmCard>
            ))}

            <ScreenFooter>
                <Button variant="ghost" onClick={() => goTo('audio')}>← Back</Button>
                <Button variant="primary" onClick={handleSeeResults} disabled={!allAnswered}>
                    See Results →
                </Button>
            </ScreenFooter>
        </motion.div>
    );
}

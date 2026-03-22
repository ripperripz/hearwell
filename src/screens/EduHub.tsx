import { motion } from 'framer-motion';
import { eduContent } from '../data/eduContent';
import { ArticleCard } from '../components/edu/ArticleCard';
import styles from './EduHub.module.css';

const pageTransition = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] as any },
};

export function EduHub() {
    return (
        <motion.div className={styles.eduHub} {...pageTransition} id="edu-hub-screen">
            <h2 className={styles.eduTitle}>Education Hub</h2>
            <p className={styles.eduSub}>
                Learn about hearing health, protection, and the latest in hearing aid technology.
            </p>

            {eduContent.map((article, i) => (
                <motion.div
                    key={article.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.3 }}
                >
                    <ArticleCard article={article} />
                </motion.div>
            ))}
        </motion.div>
    );
}

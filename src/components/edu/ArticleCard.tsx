import type { EduArticle } from '../../types';
import { OrbIcon } from '../ui/OrbIcon';
import styles from './ArticleCard.module.css';

interface ArticleCardProps {
    article: EduArticle;
}

export function ArticleCard({ article }: ArticleCardProps) {
    return (
        <div className={styles.articleCard} id={`article-${article.id}`}>
            <div className={styles.articleOrb}>
                <OrbIcon size={52} emoji={article.emoji} />
            </div>
            <div className={styles.articleContent}>
                <span className={styles.articleTag} style={{ background: article.tagColor }}>
                    {article.tag}
                </span>
                <h3 className={styles.articleTitle}>{article.title}</h3>
                <p className={styles.articleSummary}>{article.summary}</p>
                <span className={styles.articleMeta}>{article.readTime} min read</span>
            </div>
        </div>
    );
}

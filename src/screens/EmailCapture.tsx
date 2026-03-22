import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { OrbIcon } from '../components/ui/OrbIcon';
import { Button } from '../components/ui/Button';
import { ScreenFooter } from '../components/layout/ScreenFooter';
import styles from './EmailCapture.module.css';

const pageTransition = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -8 },
    transition: { duration: 0.35, ease: [0.4, 0, 0.2, 1] as any },
};

export function EmailCapture() {
    const emailData = useAppStore((s) => s.emailData);
    const setEmailData = useAppStore((s) => s.setEmailData);
    const showToast = useAppStore((s) => s.showToast);
    const goTo = useAppStore((s) => s.goTo);
    const [consent, setConsent] = useState(false);

    const canSubmit = emailData.name && emailData.email && consent;

    const handleSubmit = () => {
        setEmailData({ sent: true });
        showToast('Results sent to your email! ✉️');
        goTo('confirmation');
    };

    return (
        <motion.div className={styles.emailCapture} {...pageTransition} id="email-capture-screen">
            <div className={styles.heroSection}>
                <OrbIcon size={80} emoji="📬" glowing color="var(--primary)" />
                <h2 className={styles.heroTitle}>Get Your Results</h2>
                <p className={styles.heroSub}>
                    We'll send a detailed report to your email with personalized recommendations.
                </p>
            </div>

            <div className={styles.formSection}>
                <div className={styles.inputGroup}>
                    <label className={styles.inputLabel}>Full Name</label>
                    <input
                        className={styles.nmInput}
                        type="text"
                        placeholder="John Doe"
                        value={emailData.name || ''}
                        onChange={(e) => setEmailData({ name: e.target.value })}
                        id="input-name"
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label className={styles.inputLabel}>Email Address</label>
                    <input
                        className={styles.nmInput}
                        type="email"
                        placeholder="john@example.com"
                        value={emailData.email || ''}
                        onChange={(e) => setEmailData({ email: e.target.value })}
                        id="input-email"
                    />
                </div>

                <div className={styles.inputGroup}>
                    <label className={styles.inputLabel}>Phone (Optional)</label>
                    <input
                        className={styles.nmInput}
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={emailData.phone || ''}
                        onChange={(e) => setEmailData({ phone: e.target.value })}
                        id="input-phone"
                    />
                </div>

                <div className={styles.checkboxRow} onClick={() => setConsent(!consent)}>
                    <div className={`${styles.checkbox} ${consent ? styles.checkboxChecked : ''}`}>
                        {consent && <Check size={16} />}
                    </div>
                    <span className={styles.checkboxLabel}>
                        I agree to receive my hearing screening results and related health information via email.
                    </span>
                </div>
            </div>

            <ScreenFooter>
                <Button variant="ghost" onClick={() => goTo('results')}>← Back</Button>
                <Button variant="primary" onClick={handleSubmit} disabled={!canSubmit}>
                    Send Results →
                </Button>
            </ScreenFooter>
        </motion.div>
    );
}

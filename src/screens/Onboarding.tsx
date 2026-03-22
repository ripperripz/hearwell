import { motion } from 'framer-motion';
import { useAppStore } from '../store/appStore';
import { Button } from '../components/ui/Button';

export function Onboarding() {
    const completeOnboarding = useAppStore((s) => s.completeOnboarding);

    return (
        <motion.div 
            style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                justifyContent: 'center', 
                height: '100%', 
                padding: '24px',
                textAlign: 'center'
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <h1 style={{ marginBottom: '16px', fontSize: '24px' }}>Welcome to HearWell</h1>
            <p style={{ marginBottom: '32px', color: 'var(--muted)' }}>
                A clinically-inspired hearing screener.
            </p>
            <Button variant="primary" onClick={completeOnboarding} fullWidth>
                Enter the Clinic →
            </Button>
        </motion.div>
    );
}

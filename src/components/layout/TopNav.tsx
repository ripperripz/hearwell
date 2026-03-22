import { Settings } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import styles from './TopNav.module.css';

export function TopNav() {
    const openStoreMode = useAppStore((s) => s.openStoreMode);

    return (
        <nav className={styles.topNav} id="top-nav">
            <div className={styles.logo}>
                <div className={styles.logoOrb}>👂</div>
                <span className={styles.logoText}>
                    Hear<span className={styles.logoAccent}>Well</span>
                </span>
            </div>
            <button
                className={styles.storeBtn}
                onClick={openStoreMode}
                aria-label="Store mode settings"
                id="store-mode-btn"
            >
                <Settings size={18} />
            </button>
        </nav>
    );
}

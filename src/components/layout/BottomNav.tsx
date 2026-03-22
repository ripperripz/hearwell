import { Home, Headphones, ClipboardList, BookOpen } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import type { Screen } from '../../types';
import styles from './BottomNav.module.css';

interface NavItem {
    icon: typeof Home;
    label: string;
    screen: Screen;
}

const navItems: NavItem[] = [
    { icon: Home, label: 'Home', screen: 'welcome' },
    { icon: Headphones, label: 'Test', screen: 'audio' },
    { icon: ClipboardList, label: 'Results', screen: 'results' },
    { icon: BookOpen, label: 'Learn', screen: 'edu' },
];

export function BottomNav() {
    const currentScreen = useAppStore((s) => s.currentScreen);
    const goTo = useAppStore((s) => s.goTo);

    return (
        <nav className={styles.bottomNav} id="bottom-nav">
            {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentScreen === item.screen;
                return (
                    <button
                        key={item.screen}
                        className={`${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
                        onClick={() => goTo(item.screen)}
                        aria-label={`Navigate to ${item.label}`}
                        id={`nav-${item.screen}`}
                    >
                        <Icon size={20} />
                        <span>{item.label}</span>
                    </button>
                );
            })}
        </nav>
    );
}

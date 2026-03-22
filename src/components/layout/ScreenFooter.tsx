import type { ReactNode } from 'react';
import styles from './ScreenFooter.module.css';

interface ScreenFooterProps {
    children: ReactNode;
}

export function ScreenFooter({ children }: ScreenFooterProps) {
    return <div className={styles.screenFooter} id="screen-footer">{children}</div>;
}

import { useAppStore } from '../store/appStore';

export function useStoreMode() {
    const storeMode = useAppStore((s) => s.storeMode);
    const storeModeOpen = useAppStore((s) => s.storeModeOpen);
    const openStoreMode = useAppStore((s) => s.openStoreMode);
    const closeStoreMode = useAppStore((s) => s.closeStoreMode);
    const resetSession = useAppStore((s) => s.resetSession);

    return { storeMode, storeModeOpen, openStoreMode, closeStoreMode, resetSession };
}

import type { BandConfig } from '../types';

export const thresholds: Record<string, BandConfig> = {
    normal: {
        label: 'Normal Hearing',
        color: 'var(--success)',
        description:
            'Your results suggest your hearing is within the normal range. Continue protecting your hearing and schedule periodic check-ups.',
    },
    mild: {
        label: 'Mild Hearing Loss',
        color: 'var(--warning)',
        description:
            'Your results indicate possible mild hearing loss. You may have difficulty hearing soft sounds or understanding speech in noisy environments. A professional evaluation is recommended.',
    },
    moderate: {
        label: 'Moderate Hearing Loss',
        color: 'var(--orange)',
        description:
            'Your results suggest moderate hearing loss. You likely have difficulty following conversations, especially in groups. We strongly recommend scheduling a professional hearing evaluation.',
    },
    severe: {
        label: 'Significant Hearing Loss',
        color: 'var(--danger)',
        description:
            'Your results indicate significant hearing loss that may be impacting your daily life. Please schedule a professional hearing evaluation as soon as possible.',
    },
};

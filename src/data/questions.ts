import type { Question } from '../types';

export const questions: Question[] = [
    {
        id: 'q1',
        text: 'Does a hearing problem cause you to feel embarrassed when meeting new people?',
        options: [
            { label: 'Yes', score: 4 },
            { label: 'Sometimes', score: 2 },
            { label: 'No', score: 0 },
        ],
    },
    {
        id: 'q2',
        text: 'Does a hearing problem cause you to feel frustrated when talking to members of your family?',
        options: [
            { label: 'Yes', score: 4 },
            { label: 'Sometimes', score: 2 },
            { label: 'No', score: 0 },
        ],
    },
    {
        id: 'q3',
        text: 'Do you have difficulty hearing when someone speaks in a whisper?',
        options: [
            { label: 'Yes', score: 4 },
            { label: 'Sometimes', score: 2 },
            { label: 'No', score: 0 },
        ],
    },
    {
        id: 'q4',
        text: 'Do you feel handicapped by a hearing problem?',
        options: [
            { label: 'Yes', score: 4 },
            { label: 'Sometimes', score: 2 },
            { label: 'No', score: 0 },
        ],
    },
    {
        id: 'q5',
        text: 'Does a hearing problem cause you difficulty when visiting friends, relatives, or neighbors?',
        options: [
            { label: 'Yes', score: 4 },
            { label: 'Sometimes', score: 2 },
            { label: 'No', score: 0 },
        ],
    },
    {
        id: 'q6',
        text: 'Does a hearing problem cause you to attend religious services less often than you would like?',
        options: [
            { label: 'Yes', score: 4 },
            { label: 'Sometimes', score: 2 },
            { label: 'No', score: 0 },
        ],
    },
    {
        id: 'q7',
        text: 'Does a hearing problem cause you to have arguments with family members?',
        options: [
            { label: 'Yes', score: 4 },
            { label: 'Sometimes', score: 2 },
            { label: 'No', score: 0 },
        ],
    },
    {
        id: 'q8',
        text: 'Does a hearing problem cause you difficulty when listening to TV or radio?',
        options: [
            { label: 'Yes', score: 4 },
            { label: 'Sometimes', score: 2 },
            { label: 'No', score: 0 },
        ],
    },
    {
        id: 'q9',
        text: 'Do you feel that any difficulty with your hearing limits or hampers your personal or social life?',
        options: [
            { label: 'Yes', score: 4 },
            { label: 'Sometimes', score: 2 },
            { label: 'No', score: 0 },
        ],
    },
    {
        id: 'q10',
        text: 'Does a hearing problem cause you difficulty when in a restaurant with relatives or friends?',
        options: [
            { label: 'Yes', score: 4 },
            { label: 'Sometimes', score: 2 },
            { label: 'No', score: 0 },
        ],
    },
];

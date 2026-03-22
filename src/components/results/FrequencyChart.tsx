import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from 'recharts';
import type { AudioResults } from '../../types';
import styles from './FrequencyChart.module.css';

interface FrequencyChartProps {
    audioResults: AudioResults;
}

const freqs = [500, 1000, 2000, 4000];

export function FrequencyChart({ audioResults }: FrequencyChartProps) {
    const data = freqs.map((f) => ({
        freq: `${f}Hz`,
        left: audioResults[`left-${f}`] ? 1 : 0,
        right: audioResults[`right-${f}`] ? 1 : 0,
    }));

    return (
        <div className={styles.chartContainer} id="frequency-chart">
            <h4 className={styles.chartTitle}>Frequency Response</h4>
            <ResponsiveContainer width="100%" height={180}>
                <BarChart data={data} barGap={4} barCategoryGap="20%">
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--dark)" />
                    <XAxis
                        dataKey="freq"
                        tick={{ fontSize: 11, fontFamily: 'var(--font-mono)', fill: 'var(--muted)' }}
                        tickLine={false}
                        axisLine={false}
                    />
                    <YAxis
                        domain={[0, 1]}
                        ticks={[0, 1]}
                        tickFormatter={(v: number) => (v === 1 ? 'Heard' : 'Missed')}
                        tick={{ fontSize: 10, fontFamily: 'var(--font-mono)', fill: 'var(--muted)' }}
                        tickLine={false}
                        axisLine={false}
                        width={45}
                    />
                    <Bar dataKey="left" name="Left" radius={[4, 4, 0, 0]}>
                        {data.map((entry, i) => (
                            <Cell key={`left-${i}`} fill={entry.left ? '#4dabf7' : 'var(--dark2)'} />
                        ))}
                    </Bar>
                    <Bar dataKey="right" name="Right" radius={[4, 4, 0, 0]}>
                        {data.map((entry, i) => (
                            <Cell key={`right-${i}`} fill={entry.right ? '#ff6b6b' : 'var(--dark2)'} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}

import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MuscleChangeBreakdown } from './MuscleChangeBreakdown';
import { makeExercise } from '@/test/fixtures';
import type { ExerciseChange } from '@/lib/training/index';

function change(over: Partial<ExerciseChange> = {}): ExerciseChange {
  return {
    exerciseId: 'ex-1',
    date: '2026-01-20',
    weightKg: 30,
    reps: 7,
    kind: 'loaded',
    previous: { date: '2026-01-01', weightKg: 30, reps: 8, kind: 'loaded' },
    changePct: -2.6,
    ...over,
  };
}

describe('MuscleChangeBreakdown', () => {
  it('shows which movement dropped and by how much', () => {
    const exercise = makeExercise({ id: 'ex-1', name: 'Hammer Curl', muscleIds: ['biceps'] });

    render(
      <MuscleChangeBreakdown
        breakdown={{ date: '2026-01-20', changes: [change()] }}
        exercises={[exercise]}
      />,
    );

    expect(screen.getByText('Hammer Curl')).toBeTruthy();
    expect(screen.getByText('30 kg × 7')).toBeTruthy();
    expect(screen.getByText(/was 30 kg × 8/)).toBeTruthy();
    expect(screen.getByText('▼ 2.6%')).toBeTruthy();
  });

  it('marks a movement with no baseline as first time and new', () => {
    const exercise = makeExercise({ id: 'ex-1', name: 'Curl' });

    render(
      <MuscleChangeBreakdown
        breakdown={{ date: '2026-01-20', changes: [change({ previous: null, changePct: null })] }}
        exercises={[exercise]}
      />,
    );

    expect(screen.getByText(/first time/)).toBeTruthy();
    expect(screen.getByText('new')).toBeTruthy();
  });

  it('shows bodyweight work as reps instead of a fake weight', () => {
    const exercise = makeExercise({ id: 'ex-1', name: 'Dips' });

    render(
      <MuscleChangeBreakdown
        breakdown={{
          date: '2026-01-20',
          changes: [change({ weightKg: 0, reps: 12, previous: null, changePct: null })],
        }}
        exercises={[exercise]}
      />,
    );

    expect(screen.getByText('bodyweight × 12')).toBeTruthy();
  });
});

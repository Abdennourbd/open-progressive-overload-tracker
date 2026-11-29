import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SessionDetail } from './SessionDetail';
import { makeEntry, makeExercise, makeSession } from '@/test/fixtures';

describe('SessionDetail', () => {
  it('lists each exercise with weight, reps and sets', () => {
    const curl = makeExercise({ id: 'ex-1', name: 'Hammer Curl', muscleIds: ['biceps'] });
    const rows = makeExercise({ id: 'ex-2', name: 'Machine Rows', muscleIds: ['back'] });
    const session = makeSession('2026-11-29', [
      makeEntry({ exerciseId: 'ex-1', weightKg: 30, reps: 8, sets: 3 }),
      makeEntry({ exerciseId: 'ex-2', weightKg: 60, reps: 10, sets: 1 }),
    ]);

    render(<SessionDetail session={session} exercises={[curl, rows]} />);

    expect(screen.getByText('Hammer Curl')).toBeTruthy();
    expect(screen.getByText('30 kg × 8 · 3 sets')).toBeTruthy();
    expect(screen.getByText('Machine Rows')).toBeTruthy();
    expect(screen.getByText('60 kg × 10')).toBeTruthy();
  });

  it('shows bodyweight work as reps', () => {
    const dips = makeExercise({ id: 'ex-1', name: 'Dips' });
    const session = makeSession('2026-11-29', [
      makeEntry({ exerciseId: 'ex-1', weightKg: 0, reps: 12, sets: 1 }),
    ]);

    render(<SessionDetail session={session} exercises={[dips]} />);

    expect(screen.getByText('bodyweight × 12')).toBeTruthy();
  });
});

'use client';

import type { Exercise, Session } from '@/lib/types';

function setLabel(weightKg: number, reps: number, sets: number): string {
  const base = weightKg > 0 ? `${weightKg} kg × ${reps}` : `bodyweight × ${reps}`;
  return sets > 1 ? `${base} · ${sets} sets` : base;
}

/**
 * Everything that was done in one workout: each exercise with its weight,
 * reps and set count, so a past session can be read without opening it.
 */
export function SessionDetail({
  session,
  exercises,
}: {
  session: Session;
  exercises: Exercise[];
}) {
  const byId = new Map(exercises.map((e) => [e.id, e]));

  return (
    <div
      className="flex flex-col gap-1.5 rounded-xl bg-surface-2 px-3.5 py-2.5"
      data-testid={`session-detail-${session.date}`}
    >
      {session.entries.map((entry) => {
        const exercise = byId.get(entry.exerciseId);
        return (
          <div
            key={entry.id}
            className="flex items-baseline justify-between gap-3"
          >
            <span className="min-w-0 truncate text-sm font-medium">
              {exercise?.name ?? entry.exerciseId}
            </span>
            <span className="shrink-0 text-xs tabular-nums text-ink-soft">
              {setLabel(entry.weightKg, entry.reps, entry.sets ?? 1)}
            </span>
          </div>
        );
      })}
      {!session.entries.length ? (
        <p className="text-xs text-ink-faint">No exercises logged.</p>
      ) : null}
    </div>
  );
}

'use client';

import type { Exercise } from '@/lib/types';
import type { MuscleChangeBreakdown as Breakdown } from '@/lib/training/index';
import { changeDisplay } from '@/lib/training/change';

function setLabel(weightKg: number, reps: number): string {
  return weightKg > 0 ? `${weightKg} kg × ${reps}` : `bodyweight × ${reps}`;
}

/**
 * The movements behind a muscle's last result, one line each.
 *
 * The muscle row only shows the sum of these changes, so this is where a drop
 * becomes something a person can act on: which movement moved, from what to
 * what, and by how much.
 */
export function MuscleChangeBreakdown({
  breakdown,
  exercises,
}: {
  breakdown: Breakdown;
  exercises: Exercise[];
}) {
  const byId = new Map(exercises.map((e) => [e.id, e]));

  return (
    <section className="rounded-2xl border border-line bg-surface p-3.5">
      <div className="mb-1 flex items-baseline justify-between gap-2">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-ink-faint">
          What changed
        </h2>
        <span className="text-[11px] tabular-nums text-ink-faint">{breakdown.date}</span>
      </div>

      <div className="flex flex-col">
        {breakdown.changes.map((change) => {
          const exercise = byId.get(change.exerciseId);
          const display = changeDisplay(change.changePct);
          const colour =
            display.kind === 'up'
              ? 'text-emerald-600'
              : display.kind === 'down'
                ? 'text-red-600'
                : 'text-ink-faint';

          return (
            <div
              key={change.exerciseId}
              className="flex items-center justify-between gap-3 border-t border-line py-2 first:border-t-0"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">
                  {exercise?.name ?? change.exerciseId}
                </p>
                <p className="text-xs tabular-nums text-ink-soft">
                  {setLabel(change.weightKg, change.reps)}
                  {change.previous ? (
                    <span className="text-ink-faint">
                      {' '}
                      · was {setLabel(change.previous.weightKg, change.previous.reps)}
                    </span>
                  ) : (
                    <span className="text-ink-faint"> · first time</span>
                  )}
                </p>
              </div>

              <span className={`shrink-0 text-sm font-semibold tabular-nums ${colour}`}>
                {display.kind === 'new'
                  ? 'new'
                  : `${display.kind === 'up' ? '▲' : display.kind === 'down' ? '▼' : '='} ${display.text}`}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

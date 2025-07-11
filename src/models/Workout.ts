// models/Workout.ts
import {Instance, types} from 'mobx-state-tree';
import {differenceInMinutes} from 'date-fns';
import {WorkoutSet} from '@/models/WorkoutSet';

/**
 * Если endDate === null, значит тренировка ещё не выполнена.
 * Если startDate < сейчас, значит тренировка пропущена (если endDate не задана).
 */
export const Workout = types
  .model('Workout', {
    id: types.identifier,
    title: types.string,
    color: types.string,
    startDate: types.Date,
    endDate: types.maybeNull(types.Date),
    sets: types.optional(types.array(WorkoutSet), []),
  })
  .views((self) => ({
    get duration(): number {
      if (self.endDate) {
        return differenceInMinutes(self.endDate, self.startDate);
      }
      return 0;
    },
    get status(): 'completed' | 'missed' | 'planned' {
      const now = new Date();
      // 1. Если есть endDate, то "completed"
      if (self.endDate) {
        return 'completed';
      }
      // 2. Если startDate < текущего времени и endDate нет, то "missed"
      if (self.startDate < now) {
        return 'missed';
      }
      // 3. Иначе "planned"
      return 'planned';
    },
  }));

export interface IWorkout extends Instance<typeof Workout> {}

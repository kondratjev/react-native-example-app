import {types, Instance, flow, cast} from 'mobx-state-tree';
import {IWorkout, Workout} from '@/models/Workout';
import {endOfWeek, isSameDay, startOfWeek} from 'date-fns';
import {mockWorkouts} from '@/mocks/workouts';

export type GroupedWorkouts = {
  weekStart: Date;
  weekEnd: Date;
  workouts: IWorkout[];
};

export const WorkoutStore = types
  .model('WorkoutStore', {
    workouts: types.array(Workout),
  })
  .views((self) => ({
    get plannedAndMissedWorkouts() {
      return self.workouts.filter((workout) => workout.status === 'missed' || workout.status === 'planned');
    },
    get workoutsByWeek() {
      const result: GroupedWorkouts[] = [];

      self.workouts
        .filter((workout) => workout.status === 'completed')
        .sort((a, b) => b.startDate.getTime() - a.startDate.getTime())
        .forEach((workout) => {
          const weekStart = startOfWeek(workout.startDate, {weekStartsOn: 1});
          const weekEnd = endOfWeek(workout.startDate, {weekStartsOn: 1});

          const week = result.find((w) => {
            return isSameDay(w.weekStart, weekStart) && isSameDay(w.weekEnd, weekEnd);
          });

          if (!week) {
            result.push({
              weekStart,
              weekEnd,
              workouts: [workout],
            });
          } else {
            week.workouts.push(workout);
          }
        });

      return result;
    },
  }))
  .actions((self) => ({
    loadWorkouts: flow(function* () {
      self.workouts = cast(mockWorkouts);
    }),
    // Пример метода для установки endDate (пользователь завершил тренировку)
    completeWorkout(id: string, date: Date) {
      const w = self.workouts.find((x) => x.id === id);
      if (w) {
        w.endDate = date;
      }
    },
  }));

export interface IWorkoutStore extends Instance<typeof WorkoutStore> {}

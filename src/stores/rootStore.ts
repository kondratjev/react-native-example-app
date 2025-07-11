// stores/rootStore.ts
import {types} from 'mobx-state-tree';
import {WorkoutStore} from './WorkoutStore';

export const RootStore = types.model('RootStore', {
  workoutStore: WorkoutStore,
});

export const rootStore = RootStore.create({
  workoutStore: {
    workouts: [],
  },
});

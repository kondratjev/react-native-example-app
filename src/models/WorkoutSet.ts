import {types} from 'mobx-state-tree';

export const WorkoutSet = types.model('WorkoutSet', {
  id: types.identifier,
  reps: types.number,
  weight: types.number, // вес в килограммах
});

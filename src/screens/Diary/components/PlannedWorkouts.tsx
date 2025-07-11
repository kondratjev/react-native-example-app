import {ScrollView, Text, View} from 'react-native';
import React, {FC} from 'react';
import {IWorkout} from '@/models/Workout';

type Props = {
  workouts: IWorkout[];
};

const PlannedWorkouts: FC<Props> = ({workouts}) => {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {workouts.map((workout) => (
        <View key={workout.id}>
          <Text>{workout.title}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

export default PlannedWorkouts;

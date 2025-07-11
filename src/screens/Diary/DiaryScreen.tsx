import {SafeAreaView} from 'react-native';
import React, {useEffect} from 'react';
import CalendarStrip from '@/screens/Diary/components/CalendarStrip';
import PlannedWorkouts from '@/screens/Diary/components/PlannedWorkouts';
import WorkoutList from '@/screens/Diary/components/WorkoutList';
import {useStore} from '@/context/StoreContext';
import {observer} from 'mobx-react';

const DiaryScreen = () => {
  const {workoutStore} = useStore();

  useEffect(() => {
    workoutStore.loadWorkouts();
  }, [workoutStore]);

  return (
    <SafeAreaView style={{flex: 1}}>
      <CalendarStrip />
      <PlannedWorkouts workouts={workoutStore.plannedAndMissedWorkouts} />
      <WorkoutList groupedWorkouts={workoutStore.workoutsByWeek} />
    </SafeAreaView>
  );
};

export default observer(DiaryScreen);

import {createNativeStackNavigator} from '@react-navigation/native-stack';
import DiaryScreen from '@/screens/Diary/DiaryScreen';
import WorkoutDetailsScreen from '@/screens/WorkoutDetails/WorkoutDetailsScreen';

const DiaryStackNavigator = createNativeStackNavigator();

export const DiaryNavigation = () => {
  return (
    <DiaryStackNavigator.Navigator initialRouteName="Diary">
      <DiaryStackNavigator.Screen name="Diary" component={DiaryScreen} />
      <DiaryStackNavigator.Screen name="WorkoutDetails" component={WorkoutDetailsScreen} />
    </DiaryStackNavigator.Navigator>
  );
};

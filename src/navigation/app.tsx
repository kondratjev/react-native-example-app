import {Root} from '@/navigation/root';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

const AppStackNavigator = createNativeStackNavigator();

export const AppNavigation = () => {
  return (
    <AppStackNavigator.Navigator initialRouteName="Root">
      <AppStackNavigator.Screen name="Root" component={Root} options={{headerShown: false}} />
    </AppStackNavigator.Navigator>
  );
};

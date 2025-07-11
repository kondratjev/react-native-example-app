/* eslint-disable react/no-unstable-nested-components */
import {DiaryNavigation} from '@/navigation/diary';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const RootTabNavigator = createBottomTabNavigator();

export const Root = () => {
  return (
    <RootTabNavigator.Navigator screenOptions={{headerShown: false}}>
      <RootTabNavigator.Screen
        name="DiaryTab"
        component={DiaryNavigation}
        options={{
          tabBarLabel: 'Дневник',
          tabBarIcon: ({color}) => <MaterialCommunityIcons name="home" color={color} size={26} />,
        }}
      />
    </RootTabNavigator.Navigator>
  );
};

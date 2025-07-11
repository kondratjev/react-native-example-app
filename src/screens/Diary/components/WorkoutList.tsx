import {Text, SectionList, StyleSheet, View, TouchableOpacity} from 'react-native';
import React, {FC} from 'react';
import {observer} from 'mobx-react';
import {GroupedWorkouts} from '@/stores/WorkoutStore';
import {format} from 'date-fns';
import {useNavigation, useTheme} from '@react-navigation/native';

type Props = {
  groupedWorkouts: GroupedWorkouts[];
};

const WorkoutList: FC<Props> = ({groupedWorkouts}) => {
  const navigation = useNavigation();
  const theme = useTheme();

  const sections = groupedWorkouts.map(({weekStart, weekEnd, workouts}) => {
    const title = `${format(weekStart, 'd MMMM')} - ${format(weekEnd, 'd MMMM')}`;
    return {
      title,
      data: workouts,
    };
  });

  return (
    <SectionList
      sections={sections}
      keyExtractor={(item) => item.id}
      renderSectionHeader={({section}) => <Text style={{color: theme.colors.text}}>{section.title}</Text>}
      renderItem={({item}) => {
        return (
          <TouchableOpacity onPress={() => navigation.navigate('WorkoutDetails', {workoutId: item.id})}>
            <View style={[styles.card, {backgroundColor: theme.colors.card}]}>
              <View style={{backgroundColor: item.color, width: 12, height: 12, borderRadius: 3}} />
              <Text style={{color: theme.colors.text}}>{item.title}</Text>
              <Text>{format(item.startDate, 'EEEE')}</Text>
              <Text>Длительность (мин): {item.duration}</Text>
            </View>
          </TouchableOpacity>
        );
      }}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  calendarStrip: {
    height: 100,
    paddingBottom: 10,
  },
  card: {
    marginHorizontal: 10,
    marginVertical: 5,
  },
});

export default observer(WorkoutList);

import React from 'react';
import {ScrollView, StyleSheet, View, Text} from 'react-native';
import {useRoute} from '@react-navigation/native';
import {useStore} from '@/context/StoreContext';
import {observable} from 'mobx';

interface RouteParams {
  workoutId: string;
}

const WorkoutDetailsScreen = () => {
  const route = useRoute();
  const {workoutId} = route.params as RouteParams;
  const {workoutStore} = useStore();

  const workout = workoutStore.workouts.find((w) => w.id === workoutId);

  if (!workout) {
    return (
      <View style={styles.centered}>
        <Text>Тренировка не найдена</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{workout.title}</Text>
        <Text style={styles.subtitle}>Дата начала: {workout.startDate.toLocaleString()}</Text>
        <Text style={styles.info}>Статус: {workout.status}</Text>
        {workout.endDate && <Text style={styles.info}>Длительность: {workout.duration} мин</Text>}

        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Сеты</Text>
          {workout.sets.length > 0 ? (
            workout.sets.map((set, index) => (
              <View key={set.id} style={styles.setItem}>
                <Text style={styles.setTitle}>Сет {index + 1}</Text>
                <Text style={styles.setDescription}>
                  Повторы: {set.reps} / Вес: {set.weight} кг
                </Text>
              </View>
            ))
          ) : (
            <Text style={styles.noSets}>Нет данных о сетах</Text>
          )}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 10,
  },
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    padding: 15,
    marginVertical: 10,
    // Простая тень для iOS
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: {width: 0, height: 2},
    // Эффект для Android
    elevation: 2,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    marginBottom: 10,
  },
  info: {
    fontSize: 16,
    marginVertical: 4,
  },
  section: {
    marginTop: 15,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  setItem: {
    backgroundColor: '#eaeaea',
    borderRadius: 6,
    padding: 10,
    marginBottom: 8,
  },
  setTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  setDescription: {
    fontSize: 14,
    color: '#333',
  },
  noSets: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#777',
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default observable(WorkoutDetailsScreen);

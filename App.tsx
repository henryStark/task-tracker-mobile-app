import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator, Text, StatusBar } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { Task, FilterType } from './src/types/task';
import { createTask, toggleTaskCompletion, filterTasks } from './src/utils/taskUtils';
import { loadTasks, saveTasks } from './src/services/storage';
import TaskInput from './src/components/TaskInput';
import FilterBar from './src/components/FilterBar';
import TaskList from './src/components/TaskList';

function TaskTrackerApp() {
  const [fontsLoaded] = useFonts({
    'Montserrat-Regular': require('./src/assets/Montserrat/static/Montserrat-Regular.ttf'),
    'Montserrat-Medium': require('./src/assets/Montserrat/static/Montserrat-Medium.ttf'),
    'Montserrat-SemiBold': require('./src/assets/Montserrat/static/Montserrat-SemiBold.ttf'),
    'Montserrat-Bold': require('./src/assets/Montserrat/static/Montserrat-Bold.ttf'),
  });

  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadTasks()
      .then(setTasks)
      .finally(() => setLoading(false));
  }, []);

  const handleAddTask = async (description: string) => {
    const newTask = createTask(description);
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);

    try {
      await saveTasks(updatedTasks);
      setError(null);
    } catch (err) {
      console.warn('Storage save failed, continuing with memory storage');
    }
  };

  const handleToggleTask = async (id: string) => {
    const updatedTasks = tasks.map(task =>
      task.id === id ? toggleTaskCompletion(task) : task
    );
    setTasks(updatedTasks);

    try {
      await saveTasks(updatedTasks);
      setError(null);
    } catch (err) {
      console.warn('Storage save failed, continuing with memory storage');
    }
  };

  const handleDeleteTask = async (id: string) => {
    const updatedTasks = tasks.filter(task => task.id !== id);
    setTasks(updatedTasks);

    try {
      await saveTasks(updatedTasks);
      setError(null);
    } catch (err) {
      console.warn('Storage save failed, continuing with memory storage');
    }
  };

  const filteredTasks = filterTasks(tasks, filter);

  if (!fontsLoaded || loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#8B4513" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <StatusBar  barStyle={"dark-content"} />
      <View style={styles.header}>
        <Text style={styles.title}>Task Tracker</Text>
      </View>
      <TaskInput onAddTask={handleAddTask} />
      <FilterBar currentFilter={filter} onFilterChange={setFilter} />
      {error && (
        <View style={styles.errorBanner}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      )}
      <TaskList 
        tasks={filteredTasks} 
        onToggleTask={handleToggleTask}
        onDeleteTask={handleDeleteTask}
        filter={filter}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <TaskTrackerApp />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
  },
  header: {
    padding: 20,
    paddingTop: 16,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontFamily: 'Montserrat-SemiBold',
    color: '#000',
  },
  errorBanner: {
    backgroundColor: '#ffebee',
    padding: 12,
  },
  errorText: {
    color: '#c62828',
    fontSize: 14,
    fontFamily: 'Montserrat-Regular',
    textAlign: 'center',
  },
});

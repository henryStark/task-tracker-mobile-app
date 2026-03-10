import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import { Task, STORAGE_KEY } from '../types/task';


const storage = {
  async getItem(key: string): Promise<string | null> {
    try {
      if (Platform.OS === 'web') {
        return localStorage.getItem(key);
      }
      return await AsyncStorage.getItem(key);
    } catch (error) {
      console.warn('AsyncStorage failed, using memory fallback:', error);
      return memoryStorage.getItem(key);
    }
  },
  
  async setItem(key: string, value: string): Promise<void> {
    try {
      if (Platform.OS === 'web') {
        localStorage.setItem(key, value);
        return;
      }
      await AsyncStorage.setItem(key, value);
    } catch (error) {
      console.warn('AsyncStorage failed, using memory fallback:', error);
      memoryStorage.setItem(key, value);
    }
  },
};

// In-memory fallback storage for when AsyncStorage fails
const memoryStorage = {
  data: new Map<string, string>(),
  
  getItem(key: string): string | null {
    return this.data.get(key) || null;
  },
  
  setItem(key: string, value: string): void {
    this.data.set(key, value);
  },
};

export async function loadTasks(): Promise<Task[]> {
  try {
    const data = await storage.getItem(STORAGE_KEY);
    if (!data) return [];
    return JSON.parse(data);
  } catch (error) {
    console.error('Failed to load tasks:', error);
    return [];
  }
}

export async function saveTasks(tasks: Task[]): Promise<void> {
  try {
    await storage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Failed to save tasks:', error);
  }
}

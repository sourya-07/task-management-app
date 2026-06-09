import AsyncStorage from '@react-native-async-storage/async-storage';
import { Task } from '../types';

const KEYS = {
  AUTH_TOKEN: 'taskflow_auth_token',
  AUTH_EMAIL: 'taskflow_auth_email',
  TASKS: 'taskflow_tasks',
};

export const storage = {
  // Save authentication details.
  async saveAuth(token: string, email: string): Promise<void> {
    try {
      await AsyncStorage.multiSet([
        [KEYS.AUTH_TOKEN, token],
        [KEYS.AUTH_EMAIL, email],
      ]);
    } catch (error) {
      console.error('Error saving auth to storage:', error);
      throw new Error('Failed to save authentication details.');
    }
  },

  // Retrieve authentication token and email.
  async getAuth(): Promise<{ token: string | null; email: string | null }> {
    try {
      const [[, token], [, email]] = await AsyncStorage.multiGet([
        KEYS.AUTH_TOKEN,
        KEYS.AUTH_EMAIL,
      ]);
      return { token, email };
    } catch (error) {
      console.error('Error retrieving auth from storage:', error);
      return { token: null, email: null };
    }
  },

  // Clear authentication details.
  async clearAuth(): Promise<void> {
    try {
      await AsyncStorage.multiRemove([KEYS.AUTH_TOKEN, KEYS.AUTH_EMAIL]);
    } catch (error) {
      console.error('Error clearing auth from storage:', error);
      throw new Error('Failed to log out.');
    }
  },

  // Persist the list of tasks.
  async saveTasks(tasks: Task[]): Promise<void> {
    try {
      const serialized = JSON.stringify(tasks);
      await AsyncStorage.setItem(KEYS.TASKS, serialized);
    } catch (error) {
      console.error('Error saving tasks to storage:', error);
      throw new Error('Failed to save tasks.');
    }
  },


  // Fetch the list of tasks.
  async getTasks(): Promise<Task[]> {
    try {
      const serialized = await AsyncStorage.getItem(KEYS.TASKS);
      if (!serialized) {
        return [];
      }
      return JSON.parse(serialized) as Task[];
    } catch (error) {
      console.error('Error retrieving tasks from storage:', error);
      return [];
    }
  },
};

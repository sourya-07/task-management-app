import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Task } from '../types';
import { storage } from '../storage';

interface TasksContextType {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  addTask: (title: string, description: string, priority: Task['priority'], dueDate: string) => Promise<void>;
  updateTask: (updatedTask: Task) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
  toggleTaskStatus: (taskId: string) => Promise<void>;
  clearError: () => void;
}

const TasksContext = createContext<TasksContextType | undefined>(undefined);

export const TasksProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Load tasks on mount
  useEffect(() => {
    const loadTasks = async () => {
      try {
        const storedTasks = await storage.getTasks();
        if (storedTasks.length === 0) {
          // Seed initial mock tasks from screenshots for visual excellence out-of-the-box
          const seedTasks: Task[] = [
            {
              id: 'task_seed_1',
              title: 'Quarterly Product Design Review',
              description: 'Examine the new architectural blueprints for the React Native integration and ensure compliance with accessibility checklists.',
              priority: 'High',
              dueDate: '2026-12-15',
              status: 'Pending',
              createdAt: new Date().toISOString(),
            },
            {
              id: 'task_seed_2',
              title: 'Refactor API Integration Layer',
              description: 'Move the existing fetch logic into custom hooks to improve component legibility and centralize exception handling.',
              priority: 'Medium',
              dueDate: '2026-12-18',
              status: 'Pending',
              createdAt: new Date().toISOString(),
            },
            {
              id: 'task_seed_3',
              title: 'Update Style Documentation',
              description: 'Standardize the border-radius tokens in the documentation to match the new 8px linear spacing grid.',
              priority: 'Low',
              dueDate: '2026-12-20',
              status: 'Pending',
              createdAt: new Date().toISOString(),
            },
          ];
          setTasks(seedTasks);
          await storage.saveTasks(seedTasks);
        } else {
          setTasks(storedTasks);
        }
      } catch (err) {
        setError('Failed to load tasks from local storage.');
      } finally {
        setLoading(false);
      }
    };
    loadTasks();
  }, []);

  const addTask = useCallback(async (
    title: string,
    description: string,
    priority: Task['priority'],
    dueDate: string
  ) => {
    setError(null);
    setLoading(true);
    try {
      const newTask: Task = {
        id: `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        title,
        description,
        priority,
        dueDate,
        status: 'Pending',
        createdAt: new Date().toISOString(),
      };
      const updatedTasks = [newTask, ...tasks];
      setTasks(updatedTasks);
      await storage.saveTasks(updatedTasks);
    } catch (err) {
      setError('Failed to add new task.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [tasks]);

  const updateTask = useCallback(async (updatedTask: Task) => {
    setError(null);
    setLoading(true);
    try {
      const updatedTasks = tasks.map(task =>
        task.id === updatedTask.id ? updatedTask : task
      );
      setTasks(updatedTasks);
      await storage.saveTasks(updatedTasks);
    } catch (err) {
      setError('Failed to update task.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [tasks]);

  const deleteTask = useCallback(async (taskId: string) => {
    setError(null);
    setLoading(true);
    try {
      const updatedTasks = tasks.filter(task => task.id !== taskId);
      setTasks(updatedTasks);
      await storage.saveTasks(updatedTasks);
    } catch (err) {
      setError('Failed to delete task.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [tasks]);

  const toggleTaskStatus = useCallback(async (taskId: string) => {
    setError(null);
    setLoading(true);
    try {
      const updatedTasks = tasks.map(task => {
        if (task.id === taskId) {
          return {
            ...task,
            status: (task.status === 'Pending' ? 'Completed' : 'Pending') as 'Pending' | 'Completed',
          };
        }
        return task;
      });
      setTasks(updatedTasks);
      await storage.saveTasks(updatedTasks);
    } catch (err) {
      setError('Failed to update task status.');
      throw err;
    } finally {
      setLoading(false);
    }
  }, [tasks]);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return (
    <TasksContext.Provider
      value={{
        tasks,
        loading,
        error,
        addTask,
        updateTask,
        deleteTask,
        toggleTaskStatus,
        clearError,
      }}
    >
      {children}
    </TasksContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error('useTasks must be used within a TasksProvider');
  }
  return context;
};

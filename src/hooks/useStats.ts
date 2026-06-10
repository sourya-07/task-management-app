import { useMemo } from 'react';
import { Task, TaskStats } from '../types';

export const useStats = (tasks: Task[]): TaskStats => {
  return useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const pending = total - completed;
    const highPriority = tasks.filter(t => t.priority === 'High').length;
    
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    // Priority distribution percentage
    const highPriorityCount = tasks.filter(t => t.priority === 'High').length;
    const mediumPriorityCount = tasks.filter(t => t.priority === 'Medium').length;
    const lowPriorityCount = tasks.filter(t => t.priority === 'Low').length;

    const priorityDistribution = {
      high: total > 0 ? Math.round((highPriorityCount / total) * 100) : 0,
      medium: total > 0 ? Math.round((mediumPriorityCount / total) * 100) : 0,
      low: total > 0 ? Math.round((lowPriorityCount / total) * 100) : 0,
    };

    return {
      total,
      completed,
      pending,
      highPriority,
      completionRate,
      priorityDistribution,
    };
  }, [tasks]);
};
export type UseStatsReturn = ReturnType<typeof useStats>;

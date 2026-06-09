import { useState, useMemo, useCallback } from 'react';
import { Task, StatusFilter, PriorityFilter, SortOrder } from '../types';
import { useDebounce } from './useDebounce';

export const useFilters = (tasks: Task[]) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const debouncedSearchQuery = useDebounce(searchQuery, 300); // Debounce search by 300ms
  const [status, setStatus] = useState<StatusFilter>('All');
  const [priority, setPriority] = useState<PriorityFilter>('All');
  const [sortByDate, setSortByDate] = useState<SortOrder>('asc');

  const filteredTasks = useMemo(() => {
    return tasks
      .filter(task => {
        const cleanQuery = debouncedSearchQuery.trim();
        // Only apply search filter if query length is >= 3 characters
        const matchesSearch = cleanQuery.length >= 3
          ? task.title.toLowerCase().includes(cleanQuery.toLowerCase()) ||
            task.description.toLowerCase().includes(cleanQuery.toLowerCase())
          : true;

        const matchesStatus = status === 'All' || task.status === status;
        const matchesPriority = priority === 'All' || task.priority === priority;
        return matchesSearch && matchesStatus && matchesPriority;
      })
      .sort((a, b) => {
        const dateA = new Date(a.dueDate).getTime();
        const dateB = new Date(b.dueDate).getTime();
        if (isNaN(dateA)) return 1;
        if (isNaN(dateB)) return -1;
        return sortByDate === 'asc' ? dateA - dateB : dateB - dateA;
      });
  }, [tasks, debouncedSearchQuery, status, priority, sortByDate]);

  const toggleSortOrder = useCallback(() => {
    setSortByDate(prev => (prev === 'asc' ? 'desc' : 'asc'));
  }, []);

  const resetFilters = useCallback(() => {
    setSearchQuery('');
    setStatus('All');
    setPriority('All');
    setSortByDate('asc');
  }, []);

  return {
    searchQuery,
    setSearchQuery,
    status,
    setStatus,
    priority,
    setPriority,
    sortByDate,
    setSortByDate,
    toggleSortOrder,
    filteredTasks,
    resetFilters,
  };
};
export type UseFiltersReturn = ReturnType<typeof useFilters>;

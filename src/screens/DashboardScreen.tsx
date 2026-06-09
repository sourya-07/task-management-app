import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { useTasks } from '../hooks/useTasks';
import { useFilters } from '../hooks/useFilters';
import { useAuth } from '../hooks/useAuth';
import { TaskCard } from '../components/TaskCard';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from '../utils/theme';
import { RootStackParamList } from '../types/navigation';
import { Feather } from '@expo/vector-icons';
import { Task } from '../types';

export const DashboardScreen = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const { tasks, loading, toggleTaskStatus, deleteTask } = useTasks();
  const { logout } = useAuth();

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out of TaskFlow?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Log Out', onPress: logout, style: 'destructive' },
      ],
      { cancelable: true }
    );
  };
  
  const {
    searchQuery,
    setSearchQuery,
    status,
    setStatus,
    priority,
    setPriority,
    sortByDate,
    toggleSortOrder,
    filteredTasks,
    resetFilters,
  } = useFilters(tasks);

  const handleCreateTask = () => {
    navigation.navigate('TaskForm');
  };

  const handleEditTask = (task: Task) => {
    navigation.navigate('TaskForm', { task });
  };

  // Determine active states for combined filter list
  const isAllActive = status === 'All' && priority === 'All';
  const isPendingActive = status === 'Pending';
  const isCompletedActive = status === 'Completed';
  const isHighActive = priority === 'High';
  const isMediumActive = priority === 'Medium';
  const isLowActive = priority === 'Low';

  const handleSelectChip = (type: 'all' | 'pending' | 'completed' | 'high' | 'medium' | 'low') => {
    if (type === 'all') {
      setStatus('All');
      setPriority('All');
    } else if (type === 'pending') {
      setStatus('Pending');
    } else if (type === 'completed') {
      setStatus('Completed');
    } else if (type === 'high') {
      setPriority('High');
    } else if (type === 'medium') {
      setPriority('Medium');
    } else if (type === 'low') {
      setPriority('Low');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.neutralBg} />
      
      {/* Brand Header */}
      <View style={styles.header}>
        <View style={styles.logoRow}>
          <View style={styles.logoIcon}>
            <Feather name="check" size={18} color={COLORS.primary} style={{ marginRight: -4 }} />
            <Feather name="check" size={18} color={COLORS.primary} />
          </View>
          <Text style={styles.logoText}>TaskFlow</Text>
        </View>
        <View style={styles.headerRightRow}>
          <TouchableOpacity
            onPress={handleLogout}
            style={styles.logoutHeaderBtn}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Feather name="log-out" size={22} color={COLORS.textSecondary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Content Area */}
      <View style={styles.content}>
        
        {/* Search & Sort Row */}
        <View style={styles.searchRow}>
          <View style={styles.searchContainer}>
            <Feather name="search" size={20} color={COLORS.textSecondary} style={styles.searchIcon} />
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Search tasks..."
              placeholderTextColor={COLORS.textLight}
              style={styles.searchInput}
              autoCapitalize="none"
              autoCorrect={false}
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={() => setSearchQuery('')} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                <Feather name="x" size={16} color={COLORS.textSecondary} style={styles.clearIcon} />
              </TouchableOpacity>
            )}
          </View>
          
          <TouchableOpacity
            onPress={toggleSortOrder}
            style={styles.sortBtn}
            activeOpacity={0.7}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Feather
              name={sortByDate === 'asc' ? 'chevron-down' : 'chevron-up'}
              size={20}
              color={COLORS.primary}
            />
          </TouchableOpacity>
        </View>

        {searchQuery.trim().length > 0 && searchQuery.trim().length < 3 && (
          <Text style={styles.searchHelperText}>
            Type at least 3 characters to search...
          </Text>
        )}

        {/* Filter Chips Horizontal Scroll */}
        <View style={styles.chipsOuterContainer}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.chipsContainer}
          >
            <TouchableOpacity
              onPress={() => handleSelectChip('all')}
              style={[styles.chip, isAllActive && styles.activeChip]}
              activeOpacity={0.8}
            >
              <Text style={[styles.chipText, isAllActive && styles.activeChipText]}>All</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleSelectChip('pending')}
              style={[styles.chip, isPendingActive && styles.activeChip]}
              activeOpacity={0.8}
            >
              <Text style={[styles.chipText, isPendingActive && styles.activeChipText]}>Pending</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleSelectChip('completed')}
              style={[styles.chip, isCompletedActive && styles.activeChip]}
              activeOpacity={0.8}
            >
              <Text style={[styles.chipText, isCompletedActive && styles.activeChipText]}>Completed</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleSelectChip('high')}
              style={[styles.chip, isHighActive && styles.activeChip]}
              activeOpacity={0.8}
            >
              <Text style={[styles.chipText, isHighActive && styles.activeChipText]}>High</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleSelectChip('medium')}
              style={[styles.chip, isMediumActive && styles.activeChip]}
              activeOpacity={0.8}
            >
              <Text style={[styles.chipText, isMediumActive && styles.activeChipText]}>Medium</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleSelectChip('low')}
              style={[styles.chip, isLowActive && styles.activeChip]}
              activeOpacity={0.8}
            >
              <Text style={[styles.chipText, isLowActive && styles.activeChipText]}>Low</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Tasks List */}
        <FlatList
          data={filteredTasks}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TaskCard
              task={item}
              onPress={() => handleEditTask(item)}
              onToggleStatus={() => toggleTaskStatus(item.id)}
              onDelete={() => deleteTask(item.id)}
            />
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIconCircle}>
                <Feather name="clipboard" size={32} color={COLORS.textLight} />
              </View>
              <Text style={styles.emptyTitle}>No tasks found</Text>
              <Text style={styles.emptySubtitle}>
                {tasks.length === 0
                  ? "No tasks yet — tap + to add one"
                  : "No tasks match your active filters."}
              </Text>
              {(searchQuery || status !== 'All' || priority !== 'All') && (
                <TouchableOpacity onPress={resetFilters} style={styles.resetBtn} activeOpacity={0.7}>
                  <Text style={styles.resetBtnText}>Clear Filters</Text>
                </TouchableOpacity>
              )}
            </View>
          }
        />
      </View>

      {/* Floating Action Button (FAB) */}
      <TouchableOpacity
        style={styles.fab}
        onPress={handleCreateTask}
        activeOpacity={0.8}
      >
        <Feather name="plus" size={24} color={COLORS.white} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.neutralBg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    height: 56,
    backgroundColor: COLORS.neutralBg,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: SPACING.xs,
  },
  logoText: {
    fontSize: TYPOGRAPHY.fontSize.xl,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: 0.5,
  },
  headerRightRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutHeaderBtn: {
    padding: SPACING.xs,
  },
  content: {
    flex: 1,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  searchHelperText: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.primary,
    fontWeight: '600',
    marginTop: -SPACING.sm,
    marginBottom: SPACING.sm,
    marginLeft: SPACING.xs,
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: 44,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.md,
  },
  searchIcon: {
    marginRight: SPACING.sm,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    color: COLORS.text,
    fontSize: TYPOGRAPHY.fontSize.sm,
    padding: 0,
  },
  clearIcon: {
    marginLeft: SPACING.xs,
  },
  sortBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 44,
    width: 58,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.white,
    marginLeft: SPACING.sm,
  },
  chipsOuterContainer: {
    marginBottom: SPACING.md,
    marginHorizontal: -SPACING.lg, // bleed out to edge
  },
  chipsContainer: {
    paddingHorizontal: SPACING.lg,
    alignItems: 'center',
    height: 36,
  },
  chip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm - 2,
    borderRadius: BORDER_RADIUS.round,
    backgroundColor: COLORS.secondaryLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: SPACING.sm,
    height: 30,
    justifyContent: 'center',
  },
  activeChip: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontSize: TYPOGRAPHY.fontSize.sm - 1,
    color: COLORS.text,
    fontWeight: '600',
  },
  activeChipText: {
    color: COLORS.white,
  },
  listContent: {
    paddingBottom: 80, // Space for FAB
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 60,
    paddingHorizontal: SPACING.xxl,
  },
  emptyIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.secondaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  emptyTitle: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  emptySubtitle: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: TYPOGRAPHY.lineHeight.sm,
  },
  resetBtn: {
    marginTop: SPACING.lg,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.lg,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: BORDER_RADIUS.md,
  },
  resetBtnText: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  fab: {
    position: 'absolute',
    bottom: SPACING.xl,
    right: SPACING.xl,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.large,
  },
});
export default DashboardScreen;

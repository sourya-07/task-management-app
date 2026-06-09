import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Task } from '../types';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from '../utils/theme';
import PriorityBadge from './PriorityBadge';

interface TaskCardProps {
  task: Task;
  onPress: () => void;
  onToggleStatus: () => void;
  onDelete: () => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onPress,
  onToggleStatus,
  onDelete,
}) => {
  const isCompleted = task.status === 'Completed';

  const handleLongPress = () => {
    Alert.alert(
      'Delete Task',
      `Are you sure you want to delete "${task.title}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', onPress: onDelete, style: 'destructive' },
      ],
      { cancelable: true }
    );
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      onLongPress={handleLongPress}
      activeOpacity={0.7}
      style={[
        styles.card,
        isCompleted && styles.completedCard,
      ]}
    >
      <TouchableOpacity
        onPress={onToggleStatus}
        style={styles.checkboxContainer}
        activeOpacity={0.8}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Feather
          name={isCompleted ? 'check-circle' : 'circle'}
          size={24}
          color={isCompleted ? COLORS.success : COLORS.border}
        />
      </TouchableOpacity>

      <View style={styles.contentContainer}>
        <View style={styles.headerRow}>
          <Text
            numberOfLines={1}
            style={[
              styles.title,
              isCompleted && styles.completedText,
            ]}
          >
            {task.title}
          </Text>
          <PriorityBadge priority={task.priority} style={styles.badge} />
        </View>

        {task.description ? (
          <Text
            numberOfLines={2}
            style={[
              styles.description,
              isCompleted && styles.completedTextSecondary,
            ]}
          >
            {task.description}
          </Text>
        ) : null}

        <View style={styles.footerRow}>
          <Feather name="calendar" size={12} color={COLORS.textSecondary} style={styles.calendarIcon} />
          <Text style={styles.dateText}>
            Due {new Date(task.dueDate).toLocaleDateString(undefined, {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.small,
  },
  completedCard: {
    backgroundColor: COLORS.secondaryLight,
    borderColor: COLORS.border,
    opacity: 0.8,
  },
  checkboxContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: SPACING.md,
    minWidth: 28,
    alignSelf: 'center',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  title: {
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: 'bold',
    color: COLORS.text,
    flex: 1,
    marginRight: SPACING.sm,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: COLORS.textSecondary,
  },
  badge: {
    marginLeft: 'auto',
  },
  description: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
    lineHeight: TYPOGRAPHY.lineHeight.sm,
  },
  completedTextSecondary: {
    color: COLORS.textLight,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  calendarIcon: {
    marginRight: SPACING.xs,
  },
  dateText: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.textSecondary,
  },
});
export default TaskCard;

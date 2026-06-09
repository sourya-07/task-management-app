import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation, RouteProp, NavigationProp } from '@react-navigation/native';
import { useTasks } from '../hooks/useTasks';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS } from '../utils/theme';
import { RootStackParamList } from '../types/navigation';
import { Feather } from '@expo/vector-icons';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';

type TaskFormScreenRouteProp = RouteProp<RootStackParamList, 'TaskForm'>;

export const TaskFormScreen = () => {
  const route = useRoute<TaskFormScreenRouteProp>();
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const { addTask, updateTask, deleteTask } = useTasks();

  const taskToEdit = route.params?.task;
  const isEditMode = !!taskToEdit;

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<'Low' | 'Medium' | 'High'>('Medium');
  const [dueDate, setDueDate] = useState<Date>(new Date());
  const [isCompleted, setIsCompleted] = useState(false);
  
  // UI states
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [titleError, setTitleError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Populate form if in edit mode
  useEffect(() => {
    if (isEditMode && taskToEdit) {
      setTitle(taskToEdit.title);
      setDescription(taskToEdit.description);
      setPriority(taskToEdit.priority);
      setIsCompleted(taskToEdit.status === 'Completed');
      const parsedDate = new Date(taskToEdit.dueDate);
      setDueDate(isNaN(parsedDate.getTime()) ? new Date() : parsedDate);
    }
  }, [isEditMode, taskToEdit]);

  const handleDateChange = (event: DateTimePickerEvent, selectedDate?: Date) => {
    // On Android, datepicker dismisses automatically. On iOS, keep it open until done.
    setShowDatePicker(Platform.OS === 'ios');
    if (selectedDate) {
      setDueDate(selectedDate);
    }
  };

  const validate = () => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setTitleError('Task title is required.');
      return false;
    }
    if (trimmedTitle.length <= 5) {
      setTitleError('Title must be greater than 5 characters.');
      return false;
    }
    setTitleError(null);
    return true;
  };

  const handleSave = async () => {
    if (!validate()) return;

    setSaving(true);
    // Format due date as YYYY-MM-DD
    const dateString = dueDate.toISOString().split('T')[0];

    try {
      if (isEditMode && taskToEdit) {
        await updateTask({
          ...taskToEdit,
          title: title.trim(),
          description: description.trim(),
          priority,
          dueDate: dateString,
          status: isCompleted ? 'Completed' : 'Pending',
        });
      } else {
        await addTask(title.trim(), description.trim(), priority, dateString);
      }
      navigation.goBack();
    } catch (err) {
      Alert.alert('Save Failed', 'Could not save the task. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = () => {
    if (!taskToEdit) return;

    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task permanently?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteTask(taskToEdit.id);
              navigation.goBack();
            } catch (err) {
              Alert.alert('Error', 'Failed to delete task.');
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Custom Header matching Screen 3 design */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.headerIconBtn}
          activeOpacity={0.7}
        >
          <Feather name="arrow-left" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{isEditMode ? 'Edit Task' : 'New Task'}</Text>
        <TouchableOpacity style={styles.headerIconBtn} activeOpacity={0.7}>
          <Feather name="more-vertical" size={24} color={COLORS.text} />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardContainer}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Main Card Wrapper */}
          <View style={styles.cardContainer}>
            {/* Title field */}
            <Input
              label="Title"
              placeholder="Design System Architecture"
              required
              value={title}
              onChangeText={val => {
                setTitle(val);
                if (val.trim().length > 5) setTitleError(null);
              }}
              error={titleError}
              autoCapitalize="sentences"
            />

            {/* Description textarea */}
            <Input
              label="Description"
              placeholder="Define the atomic components and token strategy..."
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
              style={styles.textarea}
              autoCapitalize="sentences"
            />

            {/* Segmented Priority selector */}
            <View style={styles.fieldContainer}>
              <Text style={styles.label}>Priority</Text>
              <View style={styles.segmentedControl}>
                {(['Low', 'Medium', 'High'] as const).map(p => {
                  const isSelected = priority === p;
                  return (
                    <TouchableOpacity
                      key={p}
                      onPress={() => setPriority(p)}
                      style={[
                        styles.segmentButton,
                        isSelected && styles.segmentButtonSelected,
                      ]}
                      activeOpacity={0.9}
                    >
                      <Text
                        style={[
                          styles.segmentText,
                          isSelected && styles.segmentTextSelected,
                        ]}
                      >
                        {p.toUpperCase()}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            {/* Due date picker selector */}
            <View style={styles.fieldContainer}>
              <Text style={styles.label}>Due Date</Text>
              <TouchableOpacity
                onPress={() => setShowDatePicker(true)}
                style={styles.datePickerSelector}
                activeOpacity={0.7}
              >
                <Text style={styles.dateText}>{dueDate.toISOString().split('T')[0]}</Text>
                <Feather name="calendar" size={20} color={COLORS.textSecondary} />
              </TouchableOpacity>

              {showDatePicker && (
                <DateTimePicker
                  value={dueDate}
                  mode="date"
                  display={Platform.OS === 'ios' ? 'inline' : 'default'}
                  onChange={handleDateChange}
                  style={Platform.OS === 'ios' ? styles.iosDatePicker : undefined}
                />
              )}
            </View>
          </View>

          {/* Edit Mode Custom Panels (Complete & Delete) */}
          {isEditMode && (
            <View style={styles.editControlsContainer}>
              <View style={styles.switchRow}>
                <View>
                  <Text style={styles.switchLabel}>Mark as Completed</Text>
                  <Text style={styles.switchSubtitle}>
                    {isCompleted ? 'Task is completed' : 'Task is currently pending'}
                  </Text>
                </View>
                <Switch
                  value={isCompleted}
                  onValueChange={setIsCompleted}
                  trackColor={{ false: COLORS.border, true: COLORS.primaryLight }}
                  thumbColor={isCompleted ? COLORS.primary : '#FFFFFF'}
                  ios_backgroundColor={COLORS.border}
                />
              </View>

              <View style={styles.divider} />

              <TouchableOpacity
                onPress={handleDelete}
                style={styles.deleteRow}
                activeOpacity={0.7}
              >
                <Feather name="trash-2" size={20} color={COLORS.error} />
                <Text style={styles.deleteText}>Delete Task</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Sticky Save Button at Bottom */}
      <View style={styles.footer}>
        <Button
          title={isEditMode ? 'Save Changes' : 'Create Task'}
          onPress={handleSave}
          type="primary"
          icon="check-circle"
          loading={saving}
        />
      </View>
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
    borderBottomWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.neutralBg,
  },
  headerIconBtn: {
    padding: SPACING.xs,
  },
  headerTitle: {
    fontSize: TYPOGRAPHY.fontSize.lg,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: 100, // Space for footer save button
  },
  cardContainer: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING.md,
  },
  textarea: {
    height: 100,
    textAlignVertical: 'top', // align placeholder text to top for Android
    paddingTop: SPACING.sm,
  },
  fieldContainer: {
    marginBottom: SPACING.md,
  },
  label: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  segmentedControl: {
    flexDirection: 'row',
    height: 40,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
  },
  segmentButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  segmentButtonSelected: {
    backgroundColor: COLORS.primary,
  },
  segmentText: {
    fontSize: TYPOGRAPHY.fontSize.sm - 1,
    fontWeight: 'bold',
    color: COLORS.textSecondary,
  },
  segmentTextSelected: {
    color: COLORS.white,
  },
  datePickerSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: BORDER_RADIUS.md,
    backgroundColor: COLORS.white,
    paddingHorizontal: SPACING.md,
  },
  dateText: {
    fontSize: TYPOGRAPHY.fontSize.md,
    color: COLORS.text,
  },
  iosDatePicker: {
    marginTop: SPACING.sm,
    alignSelf: 'center',
  },
  editControlsContainer: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: SPACING.xs,
  },
  switchLabel: {
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  switchSubtitle: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: SPACING.md,
  },
  deleteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: SPACING.xs,
  },
  deleteText: {
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: 'bold',
    color: COLORS.error,
    marginLeft: SPACING.md,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.neutralBg,
    padding: SPACING.lg,
    borderTopWidth: 1,
    borderColor: COLORS.border,
  },
});
export default TaskFormScreen;

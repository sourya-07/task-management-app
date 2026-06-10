import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTasks } from '../hooks/useTasks';
import { useStats } from '../hooks/useStats';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from '../utils/theme';
import { Feather } from '@expo/vector-icons';
import { useAuth } from '../hooks/useAuth';

export const StatsScreen = () => {
  const { tasks } = useTasks();
  const stats = useStats(tasks);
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

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Title Block */}
        <View style={styles.titleBlock}>
          <Text style={styles.screenTitle}>Statistics</Text>
          <Text style={styles.screenSubtitle}>Performance insights for the current week.</Text>
        </View>

        {/* 4 Stat Cards Grid (2x2) */}
        <View style={styles.gridContainer}>
          <View style={styles.gridRow}>
            {/* Total Tasks Card */}
            <View style={styles.statCard}>
              <View style={styles.cardHeader}>
                <Feather name="box" size={16} color={COLORS.textSecondary} style={styles.cardIcon} />
                <Text style={styles.cardTitle}>Total</Text>
              </View>
              <Text style={styles.cardVal}>{String(stats.total).padStart(2, '0')}</Text>
            </View>

            {/* Completed Tasks Card */}
            <View style={styles.statCard}>
              <View style={styles.cardHeader}>
                <Feather name="check-circle" size={16} color={COLORS.primary} style={styles.cardIcon} />
                <Text style={styles.cardTitle}>Completed</Text>
              </View>
              <Text style={styles.cardVal}>{String(stats.completed).padStart(2, '0')}</Text>
            </View>
          </View>

          <View style={styles.gridRow}>
            {/* Pending Tasks Card */}
            <View style={styles.statCard}>
              <View style={styles.cardHeader}>
                <Feather name="clock" size={16} color={COLORS.warning} style={styles.cardIcon} />
                <Text style={styles.cardTitle}>Pending</Text>
              </View>
              <Text style={styles.cardVal}>{String(stats.pending).padStart(2, '0')}</Text>
            </View>

            {/* Urgent Tasks Card */}
            <View style={styles.statCard}>
              <View style={styles.cardHeader}>
                <Feather name="alert-circle" size={16} color={COLORS.error} style={styles.cardIcon} />
                <Text style={styles.cardTitle}>Urgent</Text>
              </View>
              <Text style={styles.cardVal}>{String(stats.highPriority).padStart(2, '0')}</Text>
            </View>
          </View>
        </View>

        {/* Priority Distribution Progress Section */}
        <View style={styles.distributionCard}>
          <Text style={styles.sectionTitle}>Priority Distribution</Text>

          {/* High Priority Progress */}
          <View style={styles.distRow}>
            <View style={styles.distRowHeader}>
              <Text style={styles.distLabel}>High Priority</Text>
              <Text style={styles.distValue}>{stats.priorityDistribution.high}%</Text>
            </View>
            <View style={styles.progressBarBg}>
              <View
                style={[
                  styles.progressBarFill,
                  {
                    width: `${stats.priorityDistribution.high}%`,
                    backgroundColor: COLORS.priority.High.text,
                  },
                ]}
              />
            </View>
          </View>

          {/* Medium Priority Progress */}
          <View style={styles.distRow}>
            <View style={styles.distRowHeader}>
              <Text style={styles.distLabel}>Medium Priority</Text>
              <Text style={styles.distValue}>{stats.priorityDistribution.medium}%</Text>
            </View>
            <View style={styles.progressBarBg}>
              <View
                style={[
                  styles.progressBarFill,
                  {
                    width: `${stats.priorityDistribution.medium}%`,
                    backgroundColor: COLORS.priority.Medium.text,
                  },
                ]}
              />
            </View>
          </View>

          {/* Low Priority Progress */}
          <View style={styles.distRow}>
            <View style={styles.distRowHeader}>
              <Text style={styles.distLabel}>Low Priority</Text>
              <Text style={styles.distValue}>{stats.priorityDistribution.low}%</Text>
            </View>
            <View style={styles.progressBarBg}>
              <View
                style={[
                  styles.progressBarFill,
                  {
                    width: `${stats.priorityDistribution.low}%`,
                    backgroundColor: COLORS.primary,
                  },
                ]}
              />
            </View>
          </View>
        </View>

      </ScrollView>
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
  scrollContent: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxxl,
  },
  titleBlock: {
    marginBottom: SPACING.lg,
  },
  screenTitle: {
    fontSize: TYPOGRAPHY.fontSize.xl + 2,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  screenSubtitle: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs - 2,
  },
  gridContainer: {
    marginBottom: SPACING.lg,
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.md,
  },
  statCard: {
    flex: 0.48,
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.small,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  cardIcon: {
    marginRight: SPACING.sm,
  },
  cardTitle: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  cardVal: {
    fontSize: TYPOGRAPHY.fontSize.xxxl,
    fontWeight: 'bold',
    color: COLORS.text,
  },
  distributionCard: {
    backgroundColor: COLORS.white,
    borderRadius: BORDER_RADIUS.lg,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.small,
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: SPACING.md,
  },
  distRow: {
    marginBottom: SPACING.md,
  },
  distRowHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  distLabel: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    fontWeight: '600',
    color: COLORS.text,
  },
  distValue: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  progressBarBg: {
    height: 6,
    backgroundColor: COLORS.secondaryLight,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 3,
  },
});
export default StatsScreen;

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS } from '../utils/theme';

interface PriorityBadgeProps {
  priority: 'High' | 'Medium' | 'Low';
  style?: object;
}

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority, style }) => {
  const activeTheme = COLORS.priority[priority] || COLORS.priority.Low;

  return (
    <View style={[styles.badge, { backgroundColor: activeTheme.bg }, style]}>
      <Text style={[styles.text, { color: activeTheme.text }]}>
        {priority.toUpperCase()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs - 2,
    borderRadius: BORDER_RADIUS.xs,
    alignSelf: 'flex-start',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});
export default PriorityBadge;

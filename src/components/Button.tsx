import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
  GestureResponderEvent,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS } from '../utils/theme';

type ButtonType = 'primary' | 'secondary' | 'outline' | 'danger';

interface ButtonProps {
  title: string;
  onPress: (event: GestureResponderEvent) => void;
  type?: ButtonType;
  loading?: boolean;
  disabled?: boolean;
  icon?: keyof typeof Feather.glyphMap;
  iconPosition?: 'left' | 'right';
  style?: object;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  type = 'primary',
  loading = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  style,
}) => {
  const isOutline = type === 'outline';
  const isSecondary = type === 'secondary';
  const isDanger = type === 'danger';

  const getContainerStyle = () => {
    if (disabled) return styles.disabledContainer;
    switch (type) {
      case 'secondary':
        return styles.secondaryContainer;
      case 'outline':
        return styles.outlineContainer;
      case 'danger':
        return styles.dangerContainer;
      case 'primary':
      default:
        return styles.primaryContainer;
    }
  };

  const getTextStyle = () => {
    if (disabled) return styles.disabledText;
    switch (type) {
      case 'outline':
        return styles.outlineText;
      case 'secondary':
      case 'danger':
      case 'primary':
      default:
        return styles.primaryText;
    }
  };

  const getIconColor = () => {
    if (disabled) return COLORS.textLight;
    if (isOutline) return COLORS.text;
    return COLORS.white;
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      style={[styles.container, getContainerStyle(), style]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={isOutline ? COLORS.primary : COLORS.white} />
      ) : (
        <View style={styles.content}>
          {icon && iconPosition === 'left' && (
            <Feather name={icon} size={18} color={getIconColor()} style={styles.leftIcon} />
          )}
          <Text style={[styles.text, getTextStyle()]}>{title}</Text>
          {icon && iconPosition === 'right' && (
            <Feather name={icon} size={18} color={getIconColor()} style={styles.rightIcon} />
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 48, // Minimum touch target size >= 44px
    borderRadius: BORDER_RADIUS.md,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: SPACING.lg,
    flexDirection: 'row',
    width: '100%',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: TYPOGRAPHY.fontSize.md,
    fontWeight: '600',
    textAlign: 'center',
  },
  leftIcon: {
    marginRight: SPACING.sm,
  },
  rightIcon: {
    marginLeft: SPACING.sm,
  },
  // Type states
  primaryContainer: {
    backgroundColor: COLORS.primary,
  },
  primaryText: {
    color: COLORS.white,
  },
  secondaryContainer: {
    backgroundColor: COLORS.secondary,
  },
  outlineContainer: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: COLORS.border,
  },
  outlineText: {
    color: COLORS.text,
  },
  dangerContainer: {
    backgroundColor: COLORS.error,
  },
  // Disabled state
  disabledContainer: {
    backgroundColor: COLORS.secondaryLight,
    borderWidth: 0,
  },
  disabledText: {
    color: COLORS.textLight,
  },
});
export default Button;

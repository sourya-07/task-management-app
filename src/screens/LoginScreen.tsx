import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useAuth } from '../hooks/useAuth';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS } from '../utils/theme';
import { Feather } from '@expo/vector-icons';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { AuthStackParamList } from '../types/navigation';

export const LoginScreen = () => {
  const navigation = useNavigation<NavigationProp<AuthStackParamList>>();
  const { login, loading, error, clearError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  // Real-time email validation
  const validateEmail = (val: string) => {
    setEmail(val);
    if (!val) {
      setEmailError('Email is required.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(val)) {
      setEmailError('Please enter a valid email address.');
    } else {
      setEmailError(null);
    }
  };

  // Real-time password validation
  const validatePassword = (val: string) => {
    setPassword(val);
    if (!val) {
      setPasswordError('Password is required.');
      return;
    }
    if (val.length < 6) {
      setPasswordError('Password must be at least 6 characters.');
    } else {
      setPasswordError(null);
    }
  };

  const handleLogin = async () => {
    // Final check before login
    validateEmail(email);
    validatePassword(password);

    if (emailError || passwordError || !email || !password) {
      Alert.alert('Validation Error', 'Please resolve errors before logging in.');
      return;
    }

    try {
      await login(email, password);
    } catch (err: any) {
      Alert.alert('Login Failed', err.message || 'Check your credentials.');
    }
  };

  // Clear global auth errors when fields change
  useEffect(() => {
    if (error) {
      clearError();
    }
  }, [email, password]);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* App Logo & Brand Header */}
        <View style={styles.headerContainer}>
          <View style={styles.logoBadge}>
            <Feather name="check-square" size={28} color={COLORS.white} />
          </View>
          <Text style={styles.brandTitle}>TaskFlow</Text>
          <Text style={styles.brandSubtitle}>Organized. Efficient. Focused.</Text>
        </View>

        {/* Credentials Form */}
        <View style={styles.formContainer}>
          <Input
            label="Email"
            placeholder="name@example.com"
            value={email}
            onChangeText={validateEmail}
            error={emailError}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <View style={styles.passwordLabelRow}>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.forgotPasswordText}>Forgot password?</Text>
            </TouchableOpacity>
          </View>
          
          <Input
            label="Password"
            placeholder="••••••••"
            value={password}
            onChangeText={validatePassword}
            error={passwordError}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Button
            title="Log In"
            onPress={handleLogin}
            type="secondary" // matches the charcoal button background color
            loading={loading}
            style={styles.loginBtn}
          />
        </View>



        {/* Form Footer */}
        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>
            Don't have an account?{' '}
            <Text
              style={styles.footerLinkText}
              onPress={() => navigation.navigate('SignUp')}
            >
              Sign up for free
            </Text>
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.xxl,
    justifyContent: 'center',
    paddingVertical: SPACING.xxxl,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: SPACING.xxl,
  },
  logoBadge: {
    width: 54,
    height: 54,
    borderRadius: BORDER_RADIUS.lg,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  brandTitle: {
    fontSize: TYPOGRAPHY.fontSize.xxl,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: 0.5,
  },
  brandSubtitle: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
  },
  formContainer: {
    width: '100%',
  },
  passwordLabelRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginBottom: -SPACING.md, // offset label margin to align nicely
    zIndex: 10,
  },
  forgotPasswordText: {
    fontSize: TYPOGRAPHY.fontSize.xs,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  loginBtn: {
    marginTop: SPACING.md,
  },

  footerContainer: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: TYPOGRAPHY.fontSize.sm,
    color: COLORS.textSecondary,
  },
  footerLinkText: {
    fontWeight: 'bold',
    color: COLORS.primary,
  },
});
export default LoginScreen;

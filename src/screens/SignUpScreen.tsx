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

export const SignUpScreen = () => {
  const navigation = useNavigation<NavigationProp<AuthStackParamList>>();
  const { signup, loading, error, clearError } = useAuth();
  
  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Validation states
  const [nameError, setNameError] = useState<string | null>(null);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [confirmPasswordError, setConfirmPasswordError] = useState<string | null>(null);

  // Real-time validations
  const validateName = (val: string) => {
    setName(val);
    if (!val.trim()) {
      setNameError('Name is required.');
    } else {
      setNameError(null);
    }
  };

  const validateEmail = (val: string) => {
    setEmail(val);
    if (!val.trim()) {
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
    // Also re-validate confirm password if it is already filled
    if (confirmPassword && val !== confirmPassword) {
      setConfirmPasswordError('Passwords do not match.');
    } else if (confirmPassword) {
      setConfirmPasswordError(null);
    }
  };

  const validateConfirmPassword = (val: string) => {
    setConfirmPassword(val);
    if (!val) {
      setConfirmPasswordError('Please confirm your password.');
      return;
    }
    if (val !== password) {
      setConfirmPasswordError('Passwords do not match.');
    } else {
      setConfirmPasswordError(null);
    }
  };

  const handleSignUp = async () => {
    // Run all validations
    validateName(name);
    validateEmail(email);
    validatePassword(password);
    validateConfirmPassword(confirmPassword);

    if (
      nameError ||
      emailError ||
      passwordError ||
      confirmPasswordError ||
      !name.trim() ||
      !email ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert('Validation Error', 'Please resolve all errors before signing up.');
      return;
    }

    try {
      await signup(name, email, password);
    } catch (err: any) {
      Alert.alert('Registration Failed', err.message || 'Could not complete registration.');
    }
  };

  // Clear global auth errors when fields change
  useEffect(() => {
    if (error) {
      clearError();
    }
  }, [name, email, password, confirmPassword]);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      {/* Custom Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.headerBackBtn}
          activeOpacity={0.7}
          hitSlop={{ top: 15, bottom: 15, left: 15, right: 15 }}
        >
          <Feather name="arrow-left" size={24} color={COLORS.text} />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Brand Header */}
        <View style={styles.headerContainer}>
          <View style={styles.logoBadge}>
            <Feather name="check-square" size={28} color={COLORS.white} />
          </View>
          <Text style={styles.brandTitle}>Create Account</Text>
          <Text style={styles.brandSubtitle}>Join TaskFlow to organize your work.</Text>
        </View>

        {/* Inputs Form */}
        <View style={styles.formContainer}>
          <Input
            label="Full Name"
            placeholder="John Doe"
            required
            value={name}
            onChangeText={validateName}
            error={nameError}
            autoCapitalize="words"
            autoCorrect={false}
          />

          <Input
            label="Email"
            placeholder="name@example.com"
            required
            value={email}
            onChangeText={validateEmail}
            error={emailError}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Input
            label="Password"
            placeholder="••••••••"
            required
            value={password}
            onChangeText={validatePassword}
            error={passwordError}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Input
            label="Confirm Password"
            placeholder="••••••••"
            required
            value={confirmPassword}
            onChangeText={validateConfirmPassword}
            error={confirmPasswordError}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Button
            title="Create Account"
            onPress={handleSignUp}
            type="primary"
            loading={loading}
            style={styles.signUpBtn}
          />
        </View>

        {/* Form Footer */}
        <View style={styles.footerContainer}>
          <Text style={styles.footerText}>
            Already have an account?{' '}
            <Text
              style={styles.footerLinkText}
              onPress={() => navigation.navigate('Login')}
            >
              Log in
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
  header: {
    height: 56,
    justifyContent: 'center',
    paddingHorizontal: SPACING.md,
    backgroundColor: COLORS.white,
  },
  headerBackBtn: {
    padding: SPACING.xs,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.xxl,
    paddingBottom: SPACING.xxxl,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
    marginTop: SPACING.md,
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
    textAlign: 'center',
  },
  formContainer: {
    width: '100%',
  },
  signUpBtn: {
    marginTop: SPACING.md,
  },
  footerContainer: {
    alignItems: 'center',
    marginTop: SPACING.xl,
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

export default SignUpScreen;

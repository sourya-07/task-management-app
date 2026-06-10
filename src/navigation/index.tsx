import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { useAuth } from '../hooks/useAuth';
import LoginScreen from '../screens/LoginScreen';
import SignUpScreen from '../screens/SignUpScreen';
import DashboardScreen from '../screens/DashboardScreen';
import StatsScreen from '../screens/StatsScreen';
import TaskFormScreen from '../screens/TaskFormScreen';
import { RootStackParamList, AuthStackParamList, AppTabParamList } from '../types/navigation';
import { COLORS, TYPOGRAPHY, SPACING } from '../utils/theme';
import { Feather } from '@expo/vector-icons';

const RootStack = createNativeStackNavigator<RootStackParamList>();
const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const AppTab = createBottomTabNavigator<AppTabParamList>();

// Auth Navigator Stack
const AuthNavigator = () => {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="Login" component={LoginScreen} />
      <AuthStack.Screen name="SignUp" component={SignUpScreen} />
    </AuthStack.Navigator>
  );
};

// Bottom Tab Navigator for Dashboard and Statistics
const TabNavigator = () => {
  return (
    <AppTab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textSecondary,
        tabBarLabelStyle: {
          fontSize: TYPOGRAPHY.fontSize.xs,
          fontWeight: '700',
          marginBottom: SPACING.xs,
        },
        tabBarStyle: {
          height: 60,
          backgroundColor: COLORS.white,
          borderTopWidth: 1,
          borderTopColor: COLORS.border,
          paddingTop: SPACING.xs,
          paddingBottom: SPACING.xs,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName: keyof typeof Feather.glyphMap = 'grid';

          if (route.name === 'DashboardTab') {
            iconName = 'grid';
          } else if (route.name === 'StatisticsTab') {
            iconName = 'bar-chart-2';
          }

          return <Feather name={iconName} size={22} color={color} />;
        },
      })}
    >
      <AppTab.Screen
        name="DashboardTab"
        component={DashboardScreen}
        options={{ tabBarLabel: 'Dashboard' }}
      />
      <AppTab.Screen
        name="StatisticsTab"
        component={StatsScreen}
        options={{ tabBarLabel: 'Statistics' }}
      />
    </AppTab.Navigator>
  );
};

// Root Switch Navigator based on auth state
export const Navigation = () => {
  const { isAuthenticated, loading } = useAuth();

  // Full screen loading during app initialization / token verification
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <RootStack.Screen name="Auth" component={AuthNavigator} />
        ) : (
          <>
            <RootStack.Screen name="App" component={TabNavigator} />
            <RootStack.Screen
              name="TaskForm"
              component={TaskFormScreen}
              options={{
                animation: 'slide_from_bottom',
              }}
            />
          </>
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.neutralBg,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
export default Navigation;

import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from './src/hooks/useAuth';
import { TasksProvider } from './src/hooks/useTasks';
import Navigation from './src/navigation';

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <TasksProvider>
          <Navigation />
        </TasksProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

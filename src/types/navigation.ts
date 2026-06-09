import { NavigatorScreenParams } from '@react-navigation/native';
import { Task } from './index';

export type AuthStackParamList = {
  Login: undefined;
  SignUp: undefined;
};

export type AppTabParamList = {
  DashboardTab: undefined;
  StatisticsTab: undefined;
};

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  App: NavigatorScreenParams<AppTabParamList>;
  TaskForm: { task?: Task } | undefined; // Used for Create (undefined) and Edit (with task)
};

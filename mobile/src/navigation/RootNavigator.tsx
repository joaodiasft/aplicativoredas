import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LoginScreen } from '../screens/LoginScreen';
import { SplashScreen } from '../screens/SplashScreen';
import { AdminAppNavigator } from './AdminAppNavigator';
import { AlunoRootNavigator } from './AlunoRootNavigator';
import { navigationRef } from './navigationRef';
import { ProfessorAppNavigator } from './ProfessorAppNavigator';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <NavigationContainer ref={navigationRef}>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false, animation: 'fade' }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen
          name="ProfessorDashboard"
          component={ProfessorAppNavigator}
        />
        <Stack.Screen name="AlunoDashboard" component={AlunoRootNavigator} />
        <Stack.Screen name="AdminDashboard" component={AdminAppNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

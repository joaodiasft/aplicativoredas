import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StyleSheet, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { ProfessorShellBar } from '../components/professor/ProfessorShellBar';
import { ProfessorAlunosScreen } from '../screens/professor/ProfessorAlunosScreen';
import { ProfessorFrequenciaScreen } from '../screens/professor/ProfessorFrequenciaScreen';
import { ProfessorInicioScreen } from '../screens/professor/ProfessorInicioScreen';
import { ProfessorMateriaisScreen } from '../screens/professor/ProfessorMateriaisScreen';
import { ProfessorTurmasScreen } from '../screens/professor/ProfessorTurmasScreen';
import { colors } from '../theme/colors';
import type { ProfessorTabParamList } from './roleNavTypes';

const Tab = createBottomTabNavigator<ProfessorTabParamList>();

export function ProfessorAppNavigator() {
  const insets = useSafeAreaInsets();
  const tabPad = Math.max(insets.bottom, 10);

  return (
    <SafeAreaView style={styles.root} edges={['top']}>
      <ProfessorShellBar subtitulo="Área do docente" />
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarStyle: {
            backgroundColor: colors.bgCard,
            borderTopWidth: StyleSheet.hairlineWidth,
            borderTopColor: colors.borderLight,
            paddingTop: 6,
            paddingBottom: tabPad,
            height: 52 + tabPad,
          },
          tabBarLabelStyle: { fontSize: 9, fontWeight: '800', marginTop: -2 },
          tabBarItemStyle: { paddingTop: 4 },
        }}
      >
        <Tab.Screen
          name="ProfessorInicio"
          component={ProfessorInicioScreen}
          options={{
            title: 'INÍCIO',
            tabBarIcon: ({ color, size, focused }) => (
              <View style={[styles.tabIconWrap, focused && styles.tabIconOn]}>
                <Ionicons name={focused ? 'home' : 'home-outline'} size={size - 2} color={color} />
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="ProfessorTurmas"
          component={ProfessorTurmasScreen}
          options={{
            title: 'TURMAS',
            tabBarIcon: ({ color, size, focused }) => (
              <View style={[styles.tabIconWrap, focused && styles.tabIconOn]}>
                <Ionicons name="layers-outline" size={size - 2} color={color} />
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="ProfessorAlunos"
          component={ProfessorAlunosScreen}
          options={{
            title: 'ALUNOS',
            tabBarIcon: ({ color, size, focused }) => (
              <View style={[styles.tabIconWrap, focused && styles.tabIconOn]}>
                <Ionicons name="people-outline" size={size - 2} color={color} />
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="ProfessorFrequencia"
          component={ProfessorFrequenciaScreen}
          options={{
            title: 'FREQ.',
            tabBarIcon: ({ color, size, focused }) => (
              <View style={[styles.tabIconWrap, focused && styles.tabIconOn]}>
                <Ionicons name="calendar-outline" size={size - 2} color={color} />
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="ProfessorMateriais"
          component={ProfessorMateriaisScreen}
          options={{
            title: 'MATERIAIS',
            tabBarIcon: ({ color, size, focused }) => (
              <View style={[styles.tabIconWrap, focused && styles.tabIconOn]}>
                <Ionicons name="cloud-upload-outline" size={size - 2} color={color} />
              </View>
            ),
          }}
        />
      </Tab.Navigator>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bgPinkTint },
  tabIconWrap: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIconOn: { backgroundColor: colors.primarySoft },
});

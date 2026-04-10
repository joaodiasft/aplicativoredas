import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AlunoAulasMateriaisScreen } from '../screens/aluno/AlunoAulasMateriaisScreen';
import { AlunoFinanceiroScreen } from '../screens/aluno/AlunoFinanceiroScreen';
import { AlunoFrequenciaScreen } from '../screens/aluno/AlunoFrequenciaScreen';
import { AlunoInicioScreen } from '../screens/aluno/AlunoInicioScreen';
import { AlunoMuralScreen } from '../screens/aluno/AlunoMuralScreen';
import { AlunoNotificacoesScreen } from '../screens/aluno/AlunoNotificacoesScreen';
import { AlunoPerfilScreen } from '../screens/aluno/AlunoPerfilScreen';
import { AlunoPlataformasScreen } from '../screens/aluno/AlunoPlataformasScreen';
import { colors } from '../theme/colors';
import type { AlunoRootStackParamList, AlunoTabParamList } from './roleNavTypes';

const Tab = createBottomTabNavigator<AlunoTabParamList>();
const Stack = createNativeStackNavigator<AlunoRootStackParamList>();

function AlunoTabNavigator() {
  const insets = useSafeAreaInsets();
  const tabPad = Math.max(insets.bottom, 10);
  return (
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
        name="AlunoTabInicio"
        component={AlunoInicioScreen}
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
        name="AlunoTabAulas"
        component={AlunoAulasMateriaisScreen}
        options={{
          title: 'AULAS',
          tabBarIcon: ({ color, size, focused }) => (
            <View style={[styles.tabIconWrap, focused && styles.tabIconOn]}>
              <Ionicons name="book-outline" size={size - 2} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="AlunoTabFrequencia"
        component={AlunoFrequenciaScreen}
        options={{
          title: 'FREQUÊNCIA',
          tabBarIcon: ({ color, size, focused }) => (
            <View style={[styles.tabIconWrap, focused && styles.tabIconOn]}>
              <Ionicons name="calendar-outline" size={size - 2} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="AlunoTabFinanceiro"
        component={AlunoFinanceiroScreen}
        options={{
          title: 'FINANCEIRO',
          tabBarIcon: ({ color, size, focused }) => (
            <View style={[styles.tabIconWrap, focused && styles.tabIconOn]}>
              <Ionicons name="wallet-outline" size={size - 2} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="AlunoTabPerfil"
        component={AlunoPerfilScreen}
        options={{
          title: 'PERFIL',
          tabBarIcon: ({ color, size, focused }) => (
            <View style={[styles.tabIconWrap, focused && styles.tabIconOn]}>
              <Ionicons name="person-outline" size={size - 2} color={color} />
            </View>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export function AlunoRootNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        contentStyle: { backgroundColor: colors.bg },
      }}
    >
      <Stack.Screen name="AlunoMainTabs" component={AlunoTabNavigator} options={{ headerShown: false }} />
      <Stack.Screen
        name="AlunoNotificacoes"
        component={AlunoNotificacoesScreen}
        options={{
          title: 'Central de Notificações',
          headerTintColor: colors.primary,
          headerStyle: { backgroundColor: colors.bgCard },
          headerShadowVisible: false,
        }}
      />
      <Stack.Screen
        name="AlunoMural"
        component={AlunoMuralScreen}
        options={{
          title: 'Mural de Avisos',
          headerTintColor: colors.primary,
          headerStyle: { backgroundColor: colors.bgCard },
          headerShadowVisible: false,
        }}
      />
      <Stack.Screen
        name="AlunoPlataformas"
        component={AlunoPlataformasScreen}
        options={{
          title: 'Plataformas Externas',
          headerTintColor: colors.primary,
          headerStyle: { backgroundColor: colors.bgCard },
          headerShadowVisible: false,
        }}
      />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  tabIconWrap: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIconOn: {
    backgroundColor: colors.primarySoft,
  },
});

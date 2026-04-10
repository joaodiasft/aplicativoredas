import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AdminAvisoAulaScreen } from '../screens/admin/AdminAvisoAulaScreen';
import { AdminAvisosScreen } from '../screens/admin/AdminAvisosScreen';
import { AdminCadastroAlunoScreen } from '../screens/admin/AdminCadastroAlunoScreen';
import { AdminCadastroTurmaScreen } from '../screens/admin/AdminCadastroTurmaScreen';
import { AdminFinanceiroPassadoScreen } from '../screens/admin/AdminFinanceiroPassadoScreen';
import { AdminFinanceiroScreen } from '../screens/admin/AdminFinanceiroScreen';
import { AdminFrequenciaAntigaScreen } from '../screens/admin/AdminFrequenciaAntigaScreen';
import { AdminFrequenciaScreen } from '../screens/admin/AdminFrequenciaScreen';
import { AdminInicioScreen } from '../screens/admin/AdminInicioScreen';
import { AdminMateriaisScreen } from '../screens/admin/AdminMateriaisScreen';
import { AdminRelatoriosScreen } from '../screens/admin/AdminRelatoriosScreen';
import { AdminResumoFinanceiroScreen } from '../screens/admin/AdminResumoFinanceiroScreen';
import { colors } from '../theme/colors';
import type { AdminStackParamList } from './roleNavTypes';

const Stack = createNativeStackNavigator<AdminStackParamList>();

export function AdminAppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="AdminInicio"
      screenOptions={{
        headerStyle: { backgroundColor: colors.bgCard },
        headerTintColor: colors.primary,
        headerTitleStyle: { fontWeight: '800', fontSize: 17, color: colors.text },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.bgPinkTint },
      }}
    >
      <Stack.Screen name="AdminInicio" component={AdminInicioScreen} options={{ headerShown: false }} />
      <Stack.Screen name="AdminCadastroAluno" component={AdminCadastroAlunoScreen} options={{ title: 'Cadastrar aluno' }} />
      <Stack.Screen name="AdminCadastroTurma" component={AdminCadastroTurmaScreen} options={{ title: 'Cadastrar turma' }} />
      <Stack.Screen name="AdminFinanceiro" component={AdminFinanceiroScreen} options={{ title: 'Lançar financeiro' }} />
      <Stack.Screen
        name="AdminFinanceiroPassado"
        component={AdminFinanceiroPassadoScreen}
        options={{ title: 'Financeiro passado' }}
      />
      <Stack.Screen name="AdminFrequencia" component={AdminFrequenciaScreen} options={{ title: 'Lançar frequência' }} />
      <Stack.Screen
        name="AdminFrequenciaAntiga"
        component={AdminFrequenciaAntigaScreen}
        options={{ title: 'Frequência antiga' }}
      />
      <Stack.Screen name="AdminMateriais" component={AdminMateriaisScreen} options={{ title: 'Subir materiais' }} />
      <Stack.Screen name="AdminAvisos" component={AdminAvisosScreen} options={{ title: 'Lançar avisos' }} />
      <Stack.Screen name="AdminAvisoAula" component={AdminAvisoAulaScreen} options={{ title: 'Aviso de aula' }} />
      <Stack.Screen
        name="AdminResumoFinanceiro"
        component={AdminResumoFinanceiroScreen}
        options={{ title: 'Resumo financeiro' }}
      />
      <Stack.Screen name="AdminRelatorios" component={AdminRelatoriosScreen} options={{ title: 'Relatórios' }} />
    </Stack.Navigator>
  );
}

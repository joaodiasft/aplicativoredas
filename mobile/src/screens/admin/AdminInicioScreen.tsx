import type { ComponentProps } from 'react';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AdminTopBar } from '../../components/admin/AdminTopBar';
import { useAuth } from '../../context/AuthContext';
import { adminDashboardResumo } from '../../mocks/adminMock';
import { logoutToLogin } from '../../navigation/logoutToWelcome';
import type { AdminStackParamList } from '../../navigation/roleNavTypes';
import { colors } from '../../theme/colors';

type Props = NativeStackScreenProps<AdminStackParamList, 'AdminInicio'>;

type Modulo = {
  titulo: string;
  subtitulo: string;
  icon: ComponentProps<typeof Ionicons>['name'];
  destino: keyof Omit<AdminStackParamList, 'AdminInicio'>;
  iconBg: string;
  iconColor: string;
};

const modulosCadastro: Modulo[] = [
  {
    titulo: 'Cadastrar aluno',
    subtitulo: 'Matrícula automática, turmas, financeiro e logins',
    icon: 'person-add-outline',
    destino: 'AdminCadastroAluno',
    iconBg: colors.primarySoft,
    iconColor: colors.primaryDark,
  },
  {
    titulo: 'Cadastrar turma',
    subtitulo: 'Código automático, vagas, horário e até 3 professores',
    icon: 'people-circle-outline',
    destino: 'AdminCadastroTurma',
    iconBg: colors.primarySoft2,
    iconColor: colors.burgundyLogo,
  },
];

const modulosOperacao: Modulo[] = [
  {
    titulo: 'Lançar financeiro',
    subtitulo: 'Mensalidade ou taxa, valor do cadastro, próximo vencimento',
    icon: 'cash-outline',
    destino: 'AdminFinanceiro',
    iconBg: colors.primarySoft,
    iconColor: colors.primary,
  },
  {
    titulo: 'Financeiro passado',
    subtitulo: 'Histórico retroativo por competência',
    icon: 'time-outline',
    destino: 'AdminFinanceiroPassado',
    iconBg: colors.warningSoft,
    iconColor: colors.warning,
  },
  {
    titulo: 'Lançar frequência',
    subtitulo: 'Chamada P / F / J por aluno',
    icon: 'calendar-number-outline',
    destino: 'AdminFrequencia',
    iconBg: colors.successSoft,
    iconColor: colors.success,
  },
  {
    titulo: 'Frequência antiga',
    subtitulo: 'Registros em datas já passadas',
    icon: 'archive-outline',
    destino: 'AdminFrequenciaAntiga',
    iconBg: colors.infoSoft,
    iconColor: colors.info,
  },
  {
    titulo: 'Subir materiais',
    subtitulo: 'Turma opcional ou todas; vínculo com aula',
    icon: 'cloud-upload-outline',
    destino: 'AdminMateriais',
    iconBg: colors.infoSoft,
    iconColor: colors.info,
  },
  {
    titulo: 'Lançar avisos',
    subtitulo: 'Público: todos, turmas (até 3) ou professores',
    icon: 'megaphone-outline',
    destino: 'AdminAvisos',
    iconBg: colors.warningSoft,
    iconColor: colors.warning,
  },
  {
    titulo: 'Aviso de aula',
    subtitulo: 'Comunicado ligado a turma e data da aula',
    icon: 'school-outline',
    destino: 'AdminAvisoAula',
    iconBg: colors.primarySoft,
    iconColor: colors.burgundy,
  },
];

const modulosAnalise: Modulo[] = [
  {
    titulo: 'Resumo financeiro',
    subtitulo: 'Por turma e curso (recebido x pendente)',
    icon: 'pie-chart-outline',
    destino: 'AdminResumoFinanceiro',
    iconBg: colors.primarySoft,
    iconColor: colors.primary,
  },
  {
    titulo: 'Relatórios completos',
    subtitulo: 'Indicadores, snapshot e exportação',
    icon: 'bar-chart-outline',
    destino: 'AdminRelatorios',
    iconBg: colors.bgGrayCard,
    iconColor: colors.burgundyLogo,
  },
];

export function AdminInicioScreen({ navigation }: Props) {
  const { user, signOut } = useAuth();
  const r = adminDashboardResumo;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <AdminTopBar onSair={() => logoutToLogin(signOut)} />

        <Text style={styles.welcomeTag}>PAINEL ADMINISTRATIVO</Text>
        <Text style={styles.welcomeNome}>Olá, {user?.nome}.</Text>
        <Text style={styles.welcomeSub}>
          Mesma identidade visual do app do aluno — atalhos abaixo para cadastros, operação e análise.
        </Text>

        <View style={styles.card}>
          <View style={styles.cardHeadRow}>
            <Ionicons name="speedometer-outline" size={22} color={colors.primary} />
            <Text style={styles.cardKicker}>DASHBOARD</Text>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statMini}>
              <Text style={styles.statNum}>{r.alunosAtivos}</Text>
              <Text style={styles.statLabel}>Alunos</Text>
            </View>
            <View style={styles.statMini}>
              <Text style={styles.statNum}>{r.turmasAtivas}</Text>
              <Text style={styles.statLabel}>Turmas</Text>
            </View>
            <View style={styles.statMini}>
              <Text style={[styles.statNum, styles.statWarn]}>{r.pendenciasFinanceiras}</Text>
              <Text style={styles.statLabel}>Pend.</Text>
            </View>
            <View style={styles.statMini}>
              <Text style={styles.statNum}>{r.frequenciaMediaTurmas}%</Text>
              <Text style={styles.statLabel}>Freq.</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.statsRow}>
            <View style={styles.statWide}>
              <Text style={styles.wideLab}>Receita no mês</Text>
              <Text style={styles.wideVal}>{r.receitaMes}</Text>
            </View>
            <View style={styles.statWide}>
              <Text style={styles.wideLab}>Inadimplência</Text>
              <Text style={styles.wideVal}>{r.inadimplenciaPct}%</Text>
            </View>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statWide}>
              <Text style={styles.wideLab}>Novos (mês)</Text>
              <Text style={styles.wideVal}>{r.novosAlunosMes}</Text>
            </View>
            <View style={styles.statWide}>
              <Text style={styles.wideLab}>Aulas hoje</Text>
              <Text style={styles.wideVal}>{r.aulasHoje}</Text>
            </View>
          </View>
          <View style={styles.chipRow}>
            <View style={styles.miniChip}>
              <Ionicons name="document-text-outline" size={16} color={colors.primary} />
              <Text style={styles.miniChipTxt}>{r.materiaisMes} materiais</Text>
            </View>
            <View style={styles.miniChip}>
              <Ionicons name="notifications-outline" size={16} color={colors.primary} />
              <Text style={styles.miniChipTxt}>{r.avisosAtivos} avisos</Text>
            </View>
          </View>
        </View>

        <Text style={styles.secao}>Cadastros</Text>
        {modulosCadastro.map((m) => (
          <Pressable
            key={m.destino}
            style={({ pressed }) => [styles.moduloCard, pressed && { opacity: 0.92 }]}
            onPress={() => navigation.navigate(m.destino)}
          >
            <View style={[styles.moduloIcon, { backgroundColor: m.iconBg }]}>
              <Ionicons name={m.icon} size={26} color={m.iconColor} />
            </View>
            <View style={styles.moduloTxt}>
              <Text style={styles.moduloTitulo}>{m.titulo}</Text>
              <Text style={styles.moduloSub}>{m.subtitulo}</Text>
            </View>
            <Ionicons name="chevron-forward" size={22} color={colors.textMuted} />
          </Pressable>
        ))}

        <Text style={styles.secao}>Operação</Text>
        {modulosOperacao.map((m) => (
          <Pressable
            key={m.destino}
            style={({ pressed }) => [styles.moduloCard, pressed && { opacity: 0.92 }]}
            onPress={() => navigation.navigate(m.destino)}
          >
            <View style={[styles.moduloIcon, { backgroundColor: m.iconBg }]}>
              <Ionicons name={m.icon} size={26} color={m.iconColor} />
            </View>
            <View style={styles.moduloTxt}>
              <Text style={styles.moduloTitulo}>{m.titulo}</Text>
              <Text style={styles.moduloSub}>{m.subtitulo}</Text>
            </View>
            <Ionicons name="chevron-forward" size={22} color={colors.textMuted} />
          </Pressable>
        ))}

        <Text style={styles.secao}>Análise</Text>
        {modulosAnalise.map((m) => (
          <Pressable
            key={m.destino}
            style={({ pressed }) => [styles.moduloCard, pressed && { opacity: 0.92 }]}
            onPress={() => navigation.navigate(m.destino)}
          >
            <View style={[styles.moduloIcon, { backgroundColor: m.iconBg }]}>
              <Ionicons name={m.icon} size={26} color={m.iconColor} />
            </View>
            <View style={styles.moduloTxt}>
              <Text style={styles.moduloTitulo}>{m.titulo}</Text>
              <Text style={styles.moduloSub}>{m.subtitulo}</Text>
            </View>
            <Ionicons name="chevron-forward" size={22} color={colors.textMuted} />
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const cardShadow = {
  shadowColor: colors.shadow,
  shadowOffset: { width: 0, height: 3 },
  shadowOpacity: 1,
  shadowRadius: 10,
  elevation: 3,
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bgPinkTint },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 48 },
  welcomeTag: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.primary,
    letterSpacing: 1,
    marginTop: 4,
  },
  welcomeNome: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
    marginTop: 8,
  },
  welcomeSub: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 8,
    lineHeight: 21,
    marginBottom: 20,
  },
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: 22,
    padding: 18,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.borderLight,
    ...cardShadow,
  },
  cardHeadRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  cardKicker: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.textMuted,
    letterSpacing: 0.6,
  },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  statMini: {
    flex: 1,
    backgroundColor: colors.bgPinkTint,
    borderRadius: 14,
    padding: 10,
    alignItems: 'center',
  },
  statNum: { fontSize: 20, fontWeight: '800', color: colors.primary },
  statWarn: { color: colors.primaryDark },
  statLabel: { fontSize: 10, fontWeight: '700', color: colors.textSecondary, marginTop: 4, textAlign: 'center' },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: colors.borderLight, marginVertical: 6 },
  statWide: {
    flex: 1,
    backgroundColor: colors.bgPinkTint,
    borderRadius: 14,
    padding: 12,
  },
  wideLab: { fontSize: 10, fontWeight: '800', color: colors.textMuted },
  wideVal: { fontSize: 16, fontWeight: '800', color: colors.text, marginTop: 4 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  miniChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  miniChipTxt: { fontSize: 12, fontWeight: '700', color: colors.primaryDark },
  secao: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.textMuted,
    letterSpacing: 0.8,
    marginBottom: 10,
    marginTop: 18,
  },
  moduloCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgCard,
    borderRadius: 22,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.borderLight,
    gap: 12,
    ...cardShadow,
  },
  moduloIcon: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moduloTxt: { flex: 1 },
  moduloTitulo: { fontSize: 16, fontWeight: '800', color: colors.text },
  moduloSub: { fontSize: 13, color: colors.textSecondary, marginTop: 2, lineHeight: 18 },
});

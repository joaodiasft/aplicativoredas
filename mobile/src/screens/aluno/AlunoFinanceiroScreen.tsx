import { Ionicons } from '@expo/vector-icons';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StudentTopBar } from '../../components/student/StudentTopBar';
import { useAuth } from '../../context/AuthContext';
import { getAlunoStudentContext } from '../../mocks/alunoContext';
import type { AlunoTabParamList } from '../../navigation/roleNavTypes';
import { colors } from '../../theme/colors';

type Props = BottomTabScreenProps<AlunoTabParamList, 'AlunoTabFinanceiro'>;

export function AlunoFinanceiroScreen(_props: Props) {
  const { user } = useAuth();
  const ctx = getAlunoStudentContext(user?.email);
  const r = ctx.financeResumo;
  const assinaturas = ctx.financeAssinaturas;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <StudentTopBar />
        <Text style={styles.pageTitle}>Financeiro</Text>
        <Text style={styles.pageSub}>
          Planos apenas dos cursos em que você está matriculado.
        </Text>

        <Text style={styles.secTit}>Suas assinaturas</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.carousel}
        >
          {assinaturas.map((s) => (
            <View
              key={s.id}
              style={[styles.subCard, s.ativo ? styles.subAtiva : styles.subInativa]}
            >
              <View style={styles.subTop}>
                <Text style={[styles.subMarca, !s.ativo && styles.subMarcaEsc]}>
                  {s.plano}
                </Text>
                <View style={[styles.subBadge, !s.ativo && styles.subBadgeEsc]}>
                  <Text style={[styles.subBadgeTxt, !s.ativo && { color: colors.text }]}>
                    {s.badge}
                  </Text>
                </View>
              </View>
              <Text style={[styles.subValor, !s.ativo && { color: colors.text }]}>{s.valor}</Text>
              <View style={styles.subCalRow}>
                <Ionicons
                  name="calendar-outline"
                  size={16}
                  color={s.ativo ? 'rgba(255,255,255,0.9)' : colors.textSecondary}
                />
                <Text style={[styles.subProx, !s.ativo && { color: colors.textSecondary }]}>
                  {' '}
                  Próximo: {s.proximo}
                </Text>
              </View>
              <View style={styles.subBtns}>
                <Pressable style={[styles.btnBranco, !s.ativo && styles.btnGhost]}>
                  <Text style={[styles.btnBrancoTxt, !s.ativo && { color: colors.primary }]}>
                    Pagar Agora
                  </Text>
                </Pressable>
                <Pressable style={[styles.btnBorda, !s.ativo && styles.btnBordaEsc]}>
                  <Text style={[styles.btnBordaTxt, s.ativo && { color: colors.white }]}>
                    Detalhes
                  </Text>
                </Pressable>
              </View>
            </View>
          ))}
        </ScrollView>

        <Text style={styles.secTit}>Resumo global</Text>
        <View style={styles.resumoWrap}>
          <View style={styles.resumoCard}>
            <View style={[styles.resumoIcon, { backgroundColor: colors.successSoft }]}>
              <Ionicons name="checkmark-circle" size={22} color={colors.success} />
            </View>
            <Text style={styles.resumoLab}>PAGOS</Text>
            <Text style={styles.resumoNum}>{r.pagos}</Text>
            <Text style={styles.resumoHint}>no período</Text>
          </View>
          <View style={styles.resumoCard}>
            <View style={[styles.resumoIcon, { backgroundColor: colors.primarySoft }]}>
              <Ionicons name="time-outline" size={22} color={colors.primary} />
            </View>
            <Text style={styles.resumoLab}>PENDENTES</Text>
            <Text style={styles.resumoNum}>{r.pendentes}</Text>
            <Text style={styles.resumoHint}>a vencer</Text>
          </View>
          <View style={styles.resumoCard}>
            <View style={[styles.resumoIcon, { backgroundColor: colors.dangerSoft }]}>
              <Ionicons name="warning-outline" size={22} color={colors.danger} />
            </View>
            <Text style={styles.resumoLab}>ATRASADOS</Text>
            <Text style={styles.resumoNum}>{r.atrasados}</Text>
            <Text style={styles.resumoHint}>regularize</Text>
          </View>
        </View>

        <View style={styles.timeBox}>
          <View style={styles.timeHead}>
            <Text style={styles.timeTit}>Linha do Tempo</Text>
            <Ionicons name="options-outline" size={22} color={colors.textMuted} />
          </View>
          {ctx.financeTimeline.map((item) => (
            <View
              key={item.id}
              style={[
                styles.timeRow,
                { borderLeftColor: item.tipo === 'pago' ? colors.success : colors.primary },
              ]}
            >
              <View style={styles.timeIcon}>
                <Ionicons name="pencil-outline" size={18} color={colors.textMuted} />
              </View>
              <View style={styles.timeMid}>
                <Text style={styles.timeNome}>{item.titulo}</Text>
                <Text style={styles.timeSub}>{item.sub}</Text>
              </View>
              <View style={styles.timeRight}>
                <Text
                  style={[
                    styles.timeValor,
                    { color: item.tipo === 'pago' ? colors.success : colors.primary },
                  ]}
                >
                  {item.valor}
                </Text>
                <View
                  style={[
                    styles.timePill,
                    item.tipo === 'pago' ? styles.pillOk : styles.pillPen,
                  ]}
                >
                  <Text
                    style={[
                      styles.timePillTxt,
                      item.tipo === 'pago' ? { color: colors.success } : { color: colors.primary },
                    ]}
                  >
                    {item.status}
                  </Text>
                </View>
              </View>
            </View>
          ))}
          <Pressable
            style={styles.loadMore}
            onPress={() => Alert.alert('Histórico', 'Carregar mais lançamentos (demo).')}
          >
            <Text style={styles.loadMoreTxt}>CARREGAR HISTÓRICO COMPLETO</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bgPinkTint },
  content: { paddingHorizontal: 16, paddingBottom: 110 },
  pageTitle: { fontSize: 28, fontWeight: '800', color: colors.text, marginTop: 8 },
  pageSub: { fontSize: 14, color: colors.textSecondary, marginTop: 6 },
  secTit: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.text,
    marginTop: 22,
    marginBottom: 12,
  },
  carousel: { paddingRight: 16, gap: 0 },
  subCard: {
    width: 280,
    borderRadius: 28,
    padding: 20,
    marginRight: 14,
  },
  subAtiva: { backgroundColor: colors.primary },
  subInativa: { backgroundColor: '#37474F' },
  subTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  subMarca: { fontSize: 10, fontWeight: '800', color: 'rgba(255,255,255,0.85)' },
  subMarcaEsc: { color: colors.textMuted },
  subBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  subBadgeEsc: { backgroundColor: colors.borderLight },
  subBadgeTxt: { fontSize: 9, fontWeight: '800', color: colors.white },
  subValor: { fontSize: 32, fontWeight: '800', color: colors.white, marginTop: 14 },
  subCalRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  subProx: { fontSize: 13, color: 'rgba(255,255,255,0.9)' },
  subBtns: { flexDirection: 'row', gap: 10, marginTop: 18 },
  btnBranco: {
    flex: 1,
    backgroundColor: colors.white,
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: 'center',
  },
  btnBrancoTxt: { fontWeight: '800', color: colors.primary, fontSize: 13 },
  btnGhost: { backgroundColor: colors.bgCard },
  btnBorda: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: 'center',
  },
  btnBordaEsc: { borderColor: colors.border },
  btnBordaTxt: { fontWeight: '800', color: colors.textSecondary, fontSize: 13 },
  resumoWrap: {
    flexDirection: 'row',
    backgroundColor: colors.bgGrayCard,
    borderRadius: 24,
    padding: 12,
    gap: 8,
  },
  resumoCard: {
    flex: 1,
    backgroundColor: colors.bgCard,
    borderRadius: 18,
    padding: 12,
    alignItems: 'center',
  },
  resumoIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resumoLab: { fontSize: 9, fontWeight: '800', color: colors.textMuted, marginTop: 8 },
  resumoNum: { fontSize: 22, fontWeight: '800', color: colors.text, marginTop: 4 },
  resumoHint: { fontSize: 9, color: colors.textMuted, marginTop: 4, textAlign: 'center' },
  timeBox: {
    backgroundColor: colors.bgCard,
    borderRadius: 28,
    padding: 16,
    marginTop: 20,
    marginBottom: 8,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 2,
  },
  timeHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  timeTit: { fontSize: 17, fontWeight: '800', color: colors.text },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg,
    borderRadius: 14,
    padding: 12,
    marginTop: 10,
    borderLeftWidth: 4,
    gap: 10,
  },
  timeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.borderLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeMid: { flex: 1 },
  timeNome: { fontSize: 14, fontWeight: '700', color: colors.text },
  timeSub: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  timeRight: { alignItems: 'flex-end' },
  timeValor: { fontSize: 14, fontWeight: '800' },
  timePill: { marginTop: 6, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 8 },
  pillOk: { backgroundColor: colors.successSoft },
  pillPen: { backgroundColor: colors.primarySoft },
  timePillTxt: { fontSize: 10, fontWeight: '800' },
  loadMore: {
    marginTop: 16,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.border,
    alignItems: 'center',
  },
  loadMoreTxt: { fontSize: 11, fontWeight: '800', color: colors.textMuted },
});

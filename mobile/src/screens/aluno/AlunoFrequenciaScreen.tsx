import { Ionicons } from '@expo/vector-icons';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DonutProgress } from '../../components/student/DonutProgress';
import { StudentTopBar } from '../../components/student/StudentTopBar';
import { useAuth } from '../../context/AuthContext';
import { getAlunoStudentContext } from '../../mocks/alunoContext';
import type { AlunoTabParamList } from '../../navigation/roleNavTypes';
import { colors } from '../../theme/colors';

type Props = BottomTabScreenProps<AlunoTabParamList, 'AlunoTabFrequencia'>;

function histBadge(s: 'presente' | 'ausente' | 'justificada') {
  if (s === 'presente') return { txt: 'PRESENTE', bg: colors.primarySoft, fg: colors.primary };
  if (s === 'justificada') return { txt: 'JUSTIFICADA', bg: colors.borderLight, fg: colors.textSecondary };
  return { txt: 'AUSENTE', bg: colors.borderLight, fg: colors.textSecondary };
}

export function AlunoFrequenciaScreen(_props: Props) {
  const { user } = useAuth();
  const ctx = getAlunoStudentContext(user?.email);
  const d = ctx.freqGlobal;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <StudentTopBar />
        <Text style={styles.kicker}>STATUS ACADÊMICO</Text>
        <Text style={styles.pageTitle}>Frequência</Text>

        <View style={styles.donutCard}>
          <DonutProgress percent={d.percent} label="PRESENÇA" />
          <Text style={styles.feedback}>
            Acompanhamento geral. Meta institucional de{' '}
            <Text style={styles.feedDestaque}>{d.meta}%</Text> de presença.
          </Text>
        </View>

        <Text style={styles.subSec}>Por curso</Text>
        <View style={styles.porCursoBox}>
          {ctx.freqPorCurso.map((f) => (
            <View key={f.curso} style={styles.porCursoRow}>
              <Text style={styles.porCursoNome}>{f.curso}</Text>
              <Text style={styles.porCursoPct}>{f.percent}%</Text>
              <View style={styles.miniTrack}>
                <View style={[styles.miniFill, { width: `${f.percent}%` }]} />
              </View>
            </View>
          ))}
        </View>

        <View style={styles.grid}>
          <View style={styles.statBox}>
            <View style={[styles.statIco, { backgroundColor: colors.primarySoft }]}>
              <Ionicons name="checkmark" size={20} color={colors.primary} />
            </View>
            <Text style={styles.statNum}>{d.presente}</Text>
            <Text style={styles.statLab}>PRESENTE</Text>
          </View>
          <View style={styles.statBox}>
            <View style={[styles.statIco, { backgroundColor: colors.borderLight }]}>
              <Ionicons name="close" size={20} color={colors.textMuted} />
            </View>
            <Text style={styles.statNum}>{d.ausente}</Text>
            <Text style={styles.statLab}>AUSENTE</Text>
          </View>
          <View style={styles.statBox}>
            <View style={[styles.statIco, { backgroundColor: colors.borderLight }]}>
              <Ionicons name="document-text-outline" size={18} color={colors.textMuted} />
            </View>
            <Text style={styles.statNum}>{d.justificadas}</Text>
            <Text style={styles.statLab}>JUSTIFICADAS</Text>
          </View>
          <View style={styles.statBox}>
            <View style={[styles.statIco, { backgroundColor: colors.borderLight }]}>
              <Ionicons name="time-outline" size={20} color={colors.textMuted} />
            </View>
            <Text style={styles.statNum}>{d.atrasos}</Text>
            <Text style={styles.statLab}>ATRASOS</Text>
          </View>
        </View>

        <View style={styles.reposHeader}>
          <Ionicons name="refresh-circle-outline" size={20} color={colors.primary} />
          <Text style={styles.reposTit}>Aulas de reposição</Text>
        </View>
        <Text style={styles.reposSub}>
          Use as reposições para recuperar conteúdo — confirme presença como numa aula regular.
        </Text>
        {ctx.freqReposicoes.map((r) => (
          <View key={r.id} style={styles.reposCard}>
            <View style={styles.reposAccent} />
            <View style={styles.reposBody}>
              <Text style={styles.reposAula}>{r.titulo}</Text>
              <Text style={styles.reposMeta}>
                {r.data} · {r.curso}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </View>
        ))}

        <View style={styles.histHead}>
          <Text style={styles.histTit}>Histórico recente</Text>
          <Pressable>
            <Text style={styles.histVer}>VER TUDO</Text>
          </Pressable>
        </View>
        {ctx.freqHistorico.map((h) => {
          const b = histBadge(h.status);
          const isRep = h.titulo.toLowerCase().includes('reposição');
          return (
            <View
              key={h.id}
              style={[
                styles.histCard,
                {
                  borderLeftColor:
                    h.status === 'presente' ? colors.primary : colors.borderLight,
                },
              ]}
            >
              <View style={styles.histIconWrap}>
                <Ionicons
                  name={isRep ? 'refresh-outline' : 'book-outline'}
                  size={18}
                  color={colors.textMuted}
                />
              </View>
              <View style={styles.histBody}>
                <Text style={styles.histAula}>{h.titulo}</Text>
                <Text style={styles.histData}>{h.data}</Text>
              </View>
              <View style={[styles.histPill, { backgroundColor: b.bg }]}>
                <Text style={[styles.histPillTxt, { color: b.fg }]}>{b.txt}</Text>
              </View>
            </View>
          );
        })}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bgPinkTint },
  content: { paddingHorizontal: 18, paddingBottom: 110 },
  kicker: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.primary,
    letterSpacing: 1,
    marginTop: 8,
  },
  pageTitle: { fontSize: 28, fontWeight: '800', color: colors.text, marginTop: 4 },
  donutCard: {
    backgroundColor: colors.bgGrayCard,
    borderRadius: 24,
    paddingVertical: 20,
    marginTop: 18,
    alignItems: 'center',
  },
  feedback: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 8,
    lineHeight: 21,
  },
  feedDestaque: { fontWeight: '800', color: colors.primary },
  subSec: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.text,
    marginTop: 22,
    marginBottom: 10,
  },
  porCursoBox: {
    backgroundColor: colors.bgCard,
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  porCursoRow: { marginBottom: 14 },
  porCursoNome: { fontSize: 13, fontWeight: '700', color: colors.text },
  porCursoPct: {
    position: 'absolute',
    right: 0,
    top: 0,
    fontSize: 14,
    fontWeight: '800',
    color: colors.primary,
  },
  miniTrack: {
    height: 6,
    backgroundColor: colors.borderLight,
    borderRadius: 3,
    marginTop: 22,
    overflow: 'hidden',
  },
  miniFill: { height: '100%', backgroundColor: colors.primary, borderRadius: 3 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 18,
  },
  statBox: {
    width: '47%',
    backgroundColor: colors.bgCard,
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 2,
  },
  statIco: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statNum: { fontSize: 26, fontWeight: '800', color: colors.text, marginTop: 8 },
  statLab: { fontSize: 11, fontWeight: '700', color: colors.textMuted, marginTop: 4 },
  reposHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 28 },
  reposTit: { fontSize: 17, fontWeight: '800', color: colors.text },
  reposSub: { fontSize: 13, color: colors.textSecondary, marginTop: 6, lineHeight: 19 },
  reposCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgCard,
    borderRadius: 16,
    marginTop: 10,
    paddingVertical: 12,
    paddingRight: 12,
    borderWidth: 1,
    borderColor: colors.primarySoft2,
    overflow: 'hidden',
  },
  reposAccent: {
    width: 4,
    alignSelf: 'stretch',
    backgroundColor: colors.primary,
    marginRight: 12,
  },
  reposBody: { flex: 1 },
  reposAula: { fontSize: 15, fontWeight: '800', color: colors.text },
  reposMeta: { fontSize: 12, color: colors.textSecondary, marginTop: 4 },
  histHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 28,
    marginBottom: 12,
  },
  histTit: { fontSize: 17, fontWeight: '800', color: colors.text },
  histVer: { fontSize: 12, fontWeight: '800', color: colors.primary },
  histCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bgCard,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderLeftWidth: 4,
    gap: 12,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 1,
  },
  histIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.bgGrayCard,
    alignItems: 'center',
    justifyContent: 'center',
  },
  histBody: { flex: 1 },
  histAula: { fontSize: 15, fontWeight: '800', color: colors.text },
  histData: { fontSize: 12, color: colors.textSecondary, marginTop: 4 },
  histPill: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999 },
  histPillTxt: { fontSize: 10, fontWeight: '800' },
});

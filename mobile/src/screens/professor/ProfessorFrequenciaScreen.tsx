import { Ionicons } from '@expo/vector-icons';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { DonutProgress } from '../../components/student/DonutProgress';
import {
  filtrarFrequenciaProfessor,
  professorPerfilDemo,
} from '../../mocks/professorMock';
import type { ProfessorTabParamList } from '../../navigation/roleNavTypes';
import { colors } from '../../theme/colors';

type Props = BottomTabScreenProps<ProfessorTabParamList, 'ProfessorFrequencia'>;

export function ProfessorFrequenciaScreen(_props: Props) {
  const freq = filtrarFrequenciaProfessor();
  const mediaPct =
    freq.length > 0
      ? Math.round(
          freq.reduce((s, x) => s + (x.presentes / x.total) * 100, 0) / freq.length
        )
      : 0;
  const ultima = freq[0];
  const totalPresencas = freq.reduce((s, x) => s + x.presentes, 0);
  const totalVagas = freq.reduce((s, x) => s + x.total, 0);

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.kicker}>CHAMADA · SUAS TURMAS</Text>
      <Text style={styles.title}>Frequência</Text>
      <Text style={styles.sub}>
        Exibindo apenas sessões das turmas vinculadas:{' '}
        <Text style={styles.subBold}>{professorPerfilDemo.turmasVinculadas.join(', ')}</Text>.
        Outras turmas da instituição não aparecem aqui.
      </Text>

      <View style={styles.donutCard}>
        <DonutProgress percent={mediaPct} label="MÉDIA" />
        <Text style={styles.donutLeg}>
          Média de presença nas últimas {freq.length} aula(s) registrada(s).
        </Text>
      </View>

      <View style={styles.resumoRow}>
        <View style={styles.resumoCard}>
          <Ionicons name="checkmark-circle" size={24} color={colors.success} />
          <Text style={styles.resumoNum}>{totalPresencas}</Text>
          <Text style={styles.resumoLab}>Presenças contadas</Text>
        </View>
        <View style={styles.resumoCard}>
          <Ionicons name="people" size={24} color={colors.primary} />
          <Text style={styles.resumoNum}>{totalVagas}</Text>
          <Text style={styles.resumoLab}>Vagas totais (sessões)</Text>
        </View>
      </View>

      {ultima ? (
        <View style={styles.destaque}>
          <Text style={styles.destTit}>Última sessão</Text>
          <Text style={styles.destAula}>{ultima.aulaTitulo}</Text>
          <Text style={styles.destData}>{ultima.data}</Text>
          <View style={styles.destBar}>
            <View
              style={[
                styles.destFill,
                { width: `${Math.round((ultima.presentes / ultima.total) * 100)}%` },
              ]}
            />
          </View>
          <Text style={styles.destPct}>
            {ultima.presentes}/{ultima.total} presentes · {ultima.justificadas} justificadas
          </Text>
        </View>
      ) : null}

      <Text style={styles.histTit}>Histórico de chamadas</Text>
      {freq.map((f) => {
        const pct = Math.round((f.presentes / f.total) * 100);
        return (
          <View key={f.id} style={styles.histCard}>
            <View style={[styles.histAccent, { backgroundColor: pct >= 85 ? colors.success : colors.warning }]} />
            <View style={styles.histBody}>
              <Text style={styles.histAula}>{f.aulaTitulo}</Text>
              <Text style={styles.histData}>{f.data}</Text>
              <Text style={styles.histTurma}>{f.turma}</Text>
              <View style={styles.histBar}>
                <View style={[styles.histFill, { width: `${pct}%` }]} />
              </View>
              <Text style={styles.histNum}>
                {f.presentes}/{f.total} ({pct}%) · {f.justificadas} justif.
              </Text>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.bgPinkTint },
  content: { paddingHorizontal: 18, paddingBottom: 110, paddingTop: 8 },
  kicker: { fontSize: 11, fontWeight: '800', color: colors.primary, letterSpacing: 1 },
  title: { fontSize: 26, fontWeight: '800', color: colors.text, marginTop: 6 },
  sub: { fontSize: 14, color: colors.textSecondary, marginTop: 8, lineHeight: 21 },
  subBold: { fontWeight: '800', color: colors.text },
  donutCard: {
    backgroundColor: colors.bgGrayCard,
    borderRadius: 24,
    paddingVertical: 20,
    marginTop: 18,
    alignItems: 'center',
  },
  donutLeg: {
    fontSize: 13,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: 24,
    marginTop: 8,
    lineHeight: 19,
  },
  resumoRow: { flexDirection: 'row', gap: 12, marginTop: 16 },
  resumoCard: {
    flex: 1,
    backgroundColor: colors.bgCard,
    borderRadius: 18,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  resumoNum: { fontSize: 22, fontWeight: '800', color: colors.text, marginTop: 8 },
  resumoLab: { fontSize: 11, fontWeight: '700', color: colors.textMuted, marginTop: 4, textAlign: 'center' },
  destaque: {
    backgroundColor: colors.primarySoft,
    borderRadius: 20,
    padding: 18,
    marginTop: 18,
  },
  destTit: { fontSize: 12, fontWeight: '800', color: colors.primary },
  destAula: { fontSize: 17, fontWeight: '800', color: colors.text, marginTop: 8 },
  destData: { fontSize: 13, color: colors.textSecondary, marginTop: 4 },
  destBar: {
    height: 8,
    backgroundColor: colors.white,
    borderRadius: 4,
    marginTop: 14,
    overflow: 'hidden',
  },
  destFill: { height: '100%', backgroundColor: colors.primary, borderRadius: 4 },
  destPct: { fontSize: 13, fontWeight: '700', color: colors.text, marginTop: 8 },
  histTit: { fontSize: 16, fontWeight: '800', color: colors.text, marginTop: 26, marginBottom: 12 },
  histCard: {
    flexDirection: 'row',
    backgroundColor: colors.bgCard,
    borderRadius: 18,
    marginBottom: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 6,
    elevation: 2,
  },
  histAccent: { width: 5 },
  histBody: { flex: 1, padding: 14 },
  histAula: { fontSize: 15, fontWeight: '800', color: colors.text },
  histData: { fontSize: 12, color: colors.textSecondary, marginTop: 4 },
  histTurma: { fontSize: 12, fontWeight: '700', color: colors.primary, marginTop: 6 },
  histBar: {
    height: 6,
    backgroundColor: colors.borderLight,
    borderRadius: 3,
    marginTop: 12,
    overflow: 'hidden',
  },
  histFill: { height: '100%', backgroundColor: colors.success, borderRadius: 3 },
  histNum: { fontSize: 12, fontWeight: '600', color: colors.textSecondary, marginTop: 8 },
});

import { Ionicons } from '@expo/vector-icons';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  filtrarAlunosProfessor,
  filtrarFrequenciaProfessor,
  filtrarTurmasProfessor,
  professorPerfilDemo,
} from '../../mocks/professorMock';
import type { ProfessorTabParamList } from '../../navigation/roleNavTypes';
import { colors } from '../../theme/colors';

type Props = BottomTabScreenProps<ProfessorTabParamList, 'ProfessorInicio'>;

export function ProfessorInicioScreen({ navigation }: Props) {
  const turmas = filtrarTurmasProfessor();
  const alunos = filtrarAlunosProfessor();
  const freq = filtrarFrequenciaProfessor();
  const t = turmas[0];
  const ultimaFreq = freq[0];
  const mediaPresenca =
    freq.length > 0
      ? Math.round(
          freq.reduce((s, x) => s + (x.presentes / x.total) * 100, 0) / freq.length
        )
      : 0;

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.kicker}>PAINEL DO DOCENTE</Text>
      <Text style={styles.title}>Dashboard</Text>
      <Text style={styles.sub}>
        Resumo das turmas vinculadas: {professorPerfilDemo.turmasVinculadas.join(', ')}.
      </Text>

      <View style={styles.grid2}>
        <View style={styles.statCard}>
          <View style={[styles.statIco, { backgroundColor: colors.primarySoft }]}>
            <Ionicons name="layers-outline" size={22} color={colors.primary} />
          </View>
          <Text style={styles.statNum}>{turmas.length}</Text>
          <Text style={styles.statLab}>Turmas</Text>
        </View>
        <View style={styles.statCard}>
          <View style={[styles.statIco, { backgroundColor: colors.infoSoft }]}>
            <Ionicons name="people-outline" size={22} color={colors.info} />
          </View>
          <Text style={styles.statNum}>{alunos.length}</Text>
          <Text style={styles.statLab}>Alunos</Text>
        </View>
      </View>

      <View style={styles.cardMagenta}>
        <Text style={styles.magK}>PRÓXIMA AULA · SUA TURMA</Text>
        <Text style={styles.magTit}>{t?.proximaAula.titulo ?? '—'}</Text>
        <View style={styles.magRow}>
          <Ionicons name="calendar-outline" size={16} color="rgba(255,255,255,0.92)" />
          <Text style={styles.magMeta}>
            {' '}
            {t?.proximaAula.data} às {t?.proximaAula.hora}
          </Text>
        </View>
        <View style={styles.magRow}>
          <Ionicons name="location-outline" size={16} color="rgba(255,255,255,0.92)" />
          <Text style={styles.magMeta}> {t?.sala ?? '—'} · Presencial</Text>
        </View>
        <Pressable style={styles.magBtn} onPress={() => navigation.navigate('ProfessorTurmas')}>
          <Text style={styles.magBtnTxt}>Ver detalhes da turma</Text>
        </Pressable>
      </View>

      <View style={styles.card}>
        <View style={styles.cardHead}>
          <Ionicons name="school-outline" size={22} color={colors.primary} />
          <Text style={styles.cardTit}>Sua turma em foco</Text>
        </View>
        {turmas.map((tm) => (
          <View key={tm.id} style={styles.turmaRes}>
            <Text style={styles.turmaNome}>{tm.nome}</Text>
            <Text style={styles.turmaCod}>{tm.codigo}</Text>
            <View style={styles.turmaRow}>
              <Text style={styles.turmaLbl}>Presença média</Text>
              <Text style={styles.turmaPct}>{tm.presencaMediaPct}%</Text>
            </View>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${tm.presencaMediaPct}%` }]} />
            </View>
            <View style={styles.turmaFoot}>
              <Text style={styles.turmaHint}>{tm.pendentesCorrecao} redações pendentes</Text>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.card}>
        <View style={styles.cardHead}>
          <Ionicons name="calendar-outline" size={22} color={colors.success} />
          <Text style={styles.cardTit}>Última chamada</Text>
        </View>
        {ultimaFreq ? (
          <>
            <Text style={styles.freqAula}>{ultimaFreq.aulaTitulo}</Text>
            <Text style={styles.freqData}>{ultimaFreq.data}</Text>
            <Text style={styles.freqNum}>
              {ultimaFreq.presentes}/{ultimaFreq.total} presentes · {ultimaFreq.justificadas}{' '}
              justif.
            </Text>
            <Text style={styles.freqMedia}>Média recente (3 aulas): ~{mediaPresenca}%</Text>
          </>
        ) : (
          <Text style={styles.empty}>Sem registos.</Text>
        )}
        <Pressable style={styles.linkBtn} onPress={() => navigation.navigate('ProfessorFrequencia')}>
          <Text style={styles.linkTxt}>Abrir frequência completa</Text>
          <Ionicons name="arrow-forward" size={18} color={colors.primary} />
        </Pressable>
      </View>

      <Text style={styles.quickTit}>Acesso rápido</Text>
      <View style={styles.quickRow}>
        <Pressable style={styles.quickTile} onPress={() => navigation.navigate('ProfessorAlunos')}>
          <Ionicons name="people" size={26} color={colors.primary} />
          <Text style={styles.quickLbl}>Alunos</Text>
        </Pressable>
        <Pressable style={styles.quickTile} onPress={() => navigation.navigate('ProfessorMateriais')}>
          <Ionicons name="cloud-upload-outline" size={26} color={colors.primary} />
          <Text style={styles.quickLbl}>Enviar material</Text>
        </Pressable>
        <Pressable style={styles.quickTile} onPress={() => navigation.navigate('ProfessorTurmas')}>
          <Ionicons name="reader-outline" size={26} color={colors.primary} />
          <Text style={styles.quickLbl}>Turmas</Text>
        </Pressable>
      </View>

      <View style={styles.hintBox}>
        <Ionicons name="information-circle-outline" size={22} color={colors.info} />
        <Text style={styles.hintTxt}>
          Especialidade: {professorPerfilDemo.especialidade}. Dados filtrados apenas às suas turmas
          vinculadas.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.bgPinkTint },
  content: { paddingHorizontal: 18, paddingBottom: 110, paddingTop: 8 },
  kicker: {
    fontSize: 11,
    fontWeight: '800',
    color: colors.primary,
    letterSpacing: 1,
  },
  title: { fontSize: 26, fontWeight: '800', color: colors.text, marginTop: 6 },
  sub: { fontSize: 14, color: colors.textSecondary, marginTop: 8, lineHeight: 21 },
  grid2: { flexDirection: 'row', gap: 12, marginTop: 20 },
  statCard: {
    flex: 1,
    backgroundColor: colors.bgCard,
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
  statIco: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statNum: { fontSize: 28, fontWeight: '800', color: colors.text, marginTop: 8 },
  statLab: { fontSize: 11, fontWeight: '700', color: colors.textMuted, marginTop: 4 },
  cardMagenta: {
    backgroundColor: colors.primary,
    borderRadius: 22,
    padding: 20,
    marginTop: 18,
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 6,
  },
  magK: { fontSize: 11, fontWeight: '800', color: 'rgba(255,255,255,0.88)', letterSpacing: 0.8 },
  magTit: { fontSize: 18, fontWeight: '800', color: colors.white, marginTop: 10, lineHeight: 24 },
  magRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10 },
  magMeta: { fontSize: 14, color: 'rgba(255,255,255,0.95)' },
  magBtn: {
    marginTop: 16,
    backgroundColor: colors.white,
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: 'center',
  },
  magBtnTxt: { fontSize: 14, fontWeight: '800', color: colors.primary },
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: 22,
    padding: 18,
    marginTop: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHead: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  cardTit: { fontSize: 17, fontWeight: '800', color: colors.text },
  turmaRes: { marginTop: 4 },
  turmaNome: { fontSize: 16, fontWeight: '800', color: colors.text },
  turmaCod: { fontSize: 13, fontWeight: '700', color: colors.primary, marginTop: 4 },
  turmaRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 },
  turmaLbl: { fontSize: 13, color: colors.textSecondary },
  turmaPct: { fontSize: 15, fontWeight: '800', color: colors.primary },
  track: {
    height: 8,
    backgroundColor: colors.borderLight,
    borderRadius: 4,
    marginTop: 8,
    overflow: 'hidden',
  },
  fill: { height: '100%', backgroundColor: colors.success, borderRadius: 4 },
  turmaFoot: { marginTop: 10 },
  turmaHint: { fontSize: 12, color: colors.textMuted },
  freqAula: { fontSize: 16, fontWeight: '800', color: colors.text },
  freqData: { fontSize: 13, color: colors.textSecondary, marginTop: 6 },
  freqNum: { fontSize: 14, color: colors.text, marginTop: 10, fontWeight: '600' },
  freqMedia: { fontSize: 13, color: colors.primary, marginTop: 8, fontWeight: '700' },
  empty: { fontSize: 14, color: colors.textMuted },
  linkBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 16,
    paddingVertical: 12,
  },
  linkTxt: { fontSize: 14, fontWeight: '800', color: colors.primary },
  quickTit: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.textMuted,
    letterSpacing: 0.6,
    marginTop: 22,
    marginBottom: 12,
  },
  quickRow: { flexDirection: 'row', gap: 10 },
  quickTile: {
    flex: 1,
    backgroundColor: colors.bgCard,
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  quickLbl: { fontSize: 10, fontWeight: '800', color: colors.text, marginTop: 8, textAlign: 'center' },
  hintBox: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: colors.infoSoft,
    borderRadius: 16,
    padding: 14,
    marginTop: 20,
    alignItems: 'flex-start',
  },
  hintTxt: { flex: 1, fontSize: 13, color: colors.text, lineHeight: 19 },
});

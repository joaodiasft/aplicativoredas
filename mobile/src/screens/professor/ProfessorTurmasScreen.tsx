import { Ionicons } from '@expo/vector-icons';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  filtrarTurmasProfessor,
  professorPerfilDemo,
} from '../../mocks/professorMock';
import type { ProfessorTabParamList } from '../../navigation/roleNavTypes';
import { colors } from '../../theme/colors';

type Props = BottomTabScreenProps<ProfessorTabParamList, 'ProfessorTurmas'>;

export function ProfessorTurmasScreen({ navigation }: Props) {
  const turmas = filtrarTurmasProfessor();

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.kicker}>GESTÃO DE TURMAS</Text>
      <Text style={styles.title}>Minhas turmas</Text>
      <Text style={styles.sub}>
        Detalhe completo das turmas vinculadas ao seu registo ({professorPerfilDemo.turmasVinculadas.join(', ')}).
      </Text>

      {turmas.map((t) => (
        <View key={t.id} style={styles.card}>
          <View style={styles.cardTop}>
            <View style={styles.badge}>
              <Text style={styles.badgeTxt}>{t.codigo}</Text>
            </View>
            <View style={styles.pend}>
              <Ionicons name="create-outline" size={16} color={colors.warning} />
              <Text style={styles.pendTxt}>{t.pendentesCorrecao} correções</Text>
            </View>
          </View>

          <Text style={styles.nome}>{t.nome}</Text>
          <Text style={styles.curso}>{t.curso}</Text>

          <View style={styles.row}>
            <Ionicons name="time-outline" size={18} color={colors.textSecondary} />
            <Text style={styles.rowTxt}>
              {t.turno} · {t.horarioPadrao}
            </Text>
          </View>
          <View style={styles.row}>
            <Ionicons name="location-outline" size={18} color={colors.textSecondary} />
            <Text style={styles.rowTxt}>{t.sala}</Text>
          </View>
          <View style={styles.row}>
            <Ionicons name="people-outline" size={18} color={colors.textSecondary} />
            <Text style={styles.rowTxt}>{t.alunos} alunos matriculados</Text>
          </View>
          <View style={styles.row}>
            <Ionicons name="checkmark-done-outline" size={18} color={colors.textSecondary} />
            <Text style={styles.rowTxt}>{t.aulasRealizadas} aulas realizadas no período</Text>
          </View>

          <View style={styles.sep} />

          <Text style={styles.secTit}>Próxima aula</Text>
          <View style={styles.proxBox}>
            <Text style={styles.proxTit}>{t.proximaAula.titulo}</Text>
            <Text style={styles.proxMeta}>
              {t.proximaAula.data} às {t.proximaAula.hora}
              {t.proximaAula.presencial ? ' · Presencial' : ''}
            </Text>
          </View>

          <Text style={styles.secTit}>Presença média da turma</Text>
          <View style={styles.presRow}>
            <Text style={styles.presPct}>{t.presencaMediaPct}%</Text>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${t.presencaMediaPct}%` }]} />
            </View>
          </View>

          <View style={styles.actions}>
            <Pressable
              style={styles.btnOutline}
              onPress={() => navigation.navigate('ProfessorAlunos')}
            >
              <Ionicons name="people-outline" size={18} color={colors.primary} />
              <Text style={styles.btnOutlineTxt}> Ver alunos</Text>
            </Pressable>
            <Pressable
              style={styles.btnPrimary}
              onPress={() =>
                Alert.alert('Planejamento', `Exportar grade da turma ${t.codigo} (demonstração).`)
              }
            >
              <Text style={styles.btnPrimaryTxt}>Planejamento</Text>
            </Pressable>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.bgPinkTint },
  content: { paddingHorizontal: 18, paddingBottom: 110, paddingTop: 8 },
  kicker: { fontSize: 11, fontWeight: '800', color: colors.primary, letterSpacing: 1 },
  title: { fontSize: 26, fontWeight: '800', color: colors.text, marginTop: 6 },
  sub: { fontSize: 14, color: colors.textSecondary, marginTop: 8, lineHeight: 21 },
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: 22,
    padding: 18,
    marginTop: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 3,
  },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  badge: {
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  badgeTxt: { fontSize: 12, fontWeight: '800', color: colors.primary },
  pend: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  pendTxt: { fontSize: 12, fontWeight: '700', color: colors.warning },
  nome: { fontSize: 20, fontWeight: '800', color: colors.text, marginTop: 14 },
  curso: { fontSize: 14, color: colors.textSecondary, marginTop: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 12 },
  rowTxt: { flex: 1, fontSize: 14, color: colors.text, lineHeight: 20 },
  sep: { height: 1, backgroundColor: colors.borderLight, marginVertical: 18 },
  secTit: { fontSize: 12, fontWeight: '800', color: colors.textMuted, letterSpacing: 0.5 },
  proxBox: {
    backgroundColor: colors.bgGrayCard,
    borderRadius: 14,
    padding: 14,
    marginTop: 10,
  },
  proxTit: { fontSize: 16, fontWeight: '800', color: colors.text },
  proxMeta: { fontSize: 13, color: colors.textSecondary, marginTop: 6 },
  presRow: { marginTop: 14 },
  presPct: { fontSize: 22, fontWeight: '800', color: colors.success },
  track: {
    height: 10,
    backgroundColor: colors.borderLight,
    borderRadius: 5,
    marginTop: 8,
    overflow: 'hidden',
  },
  fill: { height: '100%', backgroundColor: colors.success, borderRadius: 5 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 20 },
  btnOutline: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  btnOutlineTxt: { fontSize: 13, fontWeight: '800', color: colors.primary },
  btnPrimary: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    backgroundColor: colors.primary,
  },
  btnPrimaryTxt: { fontSize: 13, fontWeight: '800', color: colors.white },
});

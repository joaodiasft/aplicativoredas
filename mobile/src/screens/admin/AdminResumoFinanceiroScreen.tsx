import { ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { adminResumoFinanceiroTurmas } from '../../mocks/adminMock';
import type { AdminStackParamList } from '../../navigation/roleNavTypes';
import { adminTheme } from '../../theme/adminTheme';

type Props = NativeStackScreenProps<AdminStackParamList, 'AdminResumoFinanceiro'>;

export function AdminResumoFinanceiroScreen(_props: Props) {
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <Text style={styles.intro}>
        Visão consolidada por turma e curso (valores demonstrativos). Útil para acompanhamento de caixa e cobrança.
      </Text>

      {adminResumoFinanceiroTurmas.map((row) => (
        <View key={row.codigo} style={styles.card}>
          <Text style={styles.codigo}>{row.codigo}</Text>
          <Text style={styles.curso}>{row.curso}</Text>
          <View style={styles.grid}>
            <View style={styles.cell}>
              <Text style={styles.cellLab}>Alunos</Text>
              <Text style={styles.cellVal}>{row.alunos}</Text>
            </View>
            <View style={styles.cell}>
              <Text style={styles.cellLab}>Recebido</Text>
              <Text style={[styles.cellVal, styles.ok]}>{row.recebido}</Text>
            </View>
            <View style={styles.cell}>
              <Text style={styles.cellLab}>Pendente</Text>
              <Text style={[styles.cellVal, styles.warn]}>{row.pendente}</Text>
            </View>
          </View>
        </View>
      ))}

      <View style={styles.foot}>
        <Text style={styles.footTxt}>
          Totais agregados e comparativos entre cursos ficam disponíveis na exportação em Relatórios completos.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: adminTheme.surface },
  content: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 40 },
  intro: { fontSize: 14, color: adminTheme.textSecondary, lineHeight: 20, marginBottom: 18 },
  card: {
    backgroundColor: adminTheme.bgCard,
    borderRadius: 22,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: adminTheme.borderLight,
    shadowColor: adminTheme.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
  codigo: { fontSize: 13, fontWeight: '800', color: adminTheme.accent },
  curso: { fontSize: 16, fontWeight: '800', color: adminTheme.text, marginTop: 4 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 14 },
  cell: {
    minWidth: '30%',
    flexGrow: 1,
    backgroundColor: adminTheme.surface,
    borderRadius: 12,
    padding: 12,
  },
  cellLab: { fontSize: 11, fontWeight: '700', color: adminTheme.textMuted },
  cellVal: { fontSize: 15, fontWeight: '800', color: adminTheme.text, marginTop: 4 },
  ok: { color: adminTheme.success },
  warn: { color: adminTheme.primary },
  foot: { marginTop: 8, padding: 14, borderRadius: 14, backgroundColor: adminTheme.chip },
  footTxt: { fontSize: 12, color: adminTheme.accent, lineHeight: 18, fontWeight: '600' },
});

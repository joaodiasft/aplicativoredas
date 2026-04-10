import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  adminDashboardResumo,
  adminResumoFinanceiroTurmas,
  adminTurmasLista,
} from '../../mocks/adminMock';
import type { AdminStackParamList } from '../../navigation/roleNavTypes';
import { adminTheme } from '../../theme/adminTheme';
import { colors } from '../../theme/colors';

type Props = NativeStackScreenProps<AdminStackParamList, 'AdminRelatorios'>;

const relatorios = [
  { id: '1', titulo: 'Presença por turma', desc: 'Consolidado mensal com comparativo e justificativas.' },
  { id: '2', titulo: 'Inadimplência detalhada', desc: 'Alunos com mensalidade em atraso, valor e dias.' },
  { id: '3', titulo: 'Desempenho em redação', desc: 'Médias, evolução e notas por turma e professor.' },
  { id: '4', titulo: 'Engajamento em materiais', desc: 'Downloads, acessos e materiais por aula.' },
  { id: '5', titulo: 'Matrículas e churn', desc: 'Entradas, saídas e taxa de permanência no trimestre.' },
  { id: '6', titulo: 'Exportação contábil', desc: 'Lançamentos financeiros por centro de custo / turma.' },
];

export function AdminRelatoriosScreen(_props: Props) {
  const r = adminDashboardResumo;

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <Text style={styles.intro}>
        Relatórios completos com exportação para planilha ou PDF (demonstração). Use o resumo financeiro dedicado para
        visão rápida por turma.
      </Text>

      <View style={styles.kpiGrid}>
        <View style={styles.kpi}>
          <Text style={styles.kpiNum}>{r.alunosAtivos}</Text>
          <Text style={styles.kpiLab}>Alunos</Text>
        </View>
        <View style={styles.kpi}>
          <Text style={styles.kpiNum}>{r.turmasAtivas}</Text>
          <Text style={styles.kpiLab}>Turmas</Text>
        </View>
        <View style={styles.kpi}>
          <Text style={[styles.kpiNum, { color: colors.primary }]}>{r.pendenciasFinanceiras}</Text>
          <Text style={styles.kpiLab}>Inadimpl.</Text>
        </View>
        <View style={styles.kpi}>
          <Text style={styles.kpiNum}>{r.frequenciaMediaTurmas}%</Text>
          <Text style={styles.kpiLab}>Freq. média</Text>
        </View>
        <View style={styles.kpiWide}>
          <Text style={styles.kpiSmallLab}>Receita no mês</Text>
          <Text style={styles.kpiWideNum}>{r.receitaMes}</Text>
        </View>
        <View style={styles.kpiWide}>
          <Text style={styles.kpiSmallLab}>Inadimplência</Text>
          <Text style={styles.kpiWideNum}>{r.inadimplenciaPct}%</Text>
        </View>
      </View>

      <Text style={styles.subTit}>Snapshot por turma (amostra)</Text>
      {adminResumoFinanceiroTurmas.slice(0, 2).map((row) => (
        <View key={row.codigo} style={styles.miniCard}>
          <Text style={styles.miniTit}>{row.codigo}</Text>
          <Text style={styles.miniSub}>
            {row.curso} · {row.alunos} alunos · {row.recebido} recebido
          </Text>
        </View>
      ))}

      <Text style={styles.subTit}>Grade horária (mock)</Text>
      {adminTurmasLista.map((t) => (
        <View key={t.id} style={styles.miniCard}>
          <Text style={styles.miniTit}>{t.nome}</Text>
          <Text style={styles.miniSub}>{t.horario}</Text>
        </View>
      ))}

      {relatorios.map((rep) => (
        <View key={rep.id} style={styles.card}>
          <Text style={styles.cardTit}>{rep.titulo}</Text>
          <Text style={styles.cardDesc}>{rep.desc}</Text>
          <View style={styles.rowBtns}>
            <Pressable
              style={styles.btnSm}
              onPress={() => Alert.alert('Exportar', `Gerando ${rep.titulo} (demo)...`)}
            >
              <Text style={styles.btnSmTxt}>Exportar PDF</Text>
            </Pressable>
            <Pressable
              style={[styles.btnSm, styles.btnSmOut]}
              onPress={() => Alert.alert('CSV', `Download CSV — ${rep.titulo} (demo)`)}
            >
              <Text style={[styles.btnSmTxt, styles.btnSmOutTxt]}>CSV</Text>
            </Pressable>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: adminTheme.surface },
  content: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 40 },
  intro: { fontSize: 14, color: adminTheme.textSecondary, lineHeight: 20, marginBottom: 18 },
  kpiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
  kpi: {
    width: '47%',
    backgroundColor: adminTheme.bgCard,
    borderRadius: 22,
    padding: 14,
    borderWidth: 1,
    borderColor: adminTheme.borderLight,
    shadowColor: adminTheme.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
  kpiWide: {
    width: '100%',
    backgroundColor: adminTheme.bgCard,
    borderRadius: 22,
    padding: 14,
    borderWidth: 1,
    borderColor: adminTheme.borderLight,
    shadowColor: adminTheme.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
  kpiNum: { fontSize: 22, fontWeight: '800', color: adminTheme.accent },
  kpiLab: { fontSize: 11, color: adminTheme.textSecondary, marginTop: 4, fontWeight: '600' },
  kpiSmallLab: { fontSize: 11, fontWeight: '700', color: adminTheme.textMuted },
  kpiWideNum: { fontSize: 18, fontWeight: '800', color: adminTheme.text, marginTop: 4 },
  subTit: {
    fontSize: 13,
    fontWeight: '800',
    color: adminTheme.text,
    marginBottom: 10,
    marginTop: 8,
  },
  miniCard: {
    backgroundColor: adminTheme.chip,
    borderRadius: 14,
    padding: 12,
    marginBottom: 8,
  },
  miniTit: { fontSize: 14, fontWeight: '800', color: adminTheme.accent },
  miniSub: { fontSize: 12, color: adminTheme.textSecondary, marginTop: 4 },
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
  cardTit: { fontSize: 16, fontWeight: '800', color: adminTheme.text },
  cardDesc: { fontSize: 13, color: adminTheme.textSecondary, marginTop: 6, lineHeight: 18 },
  rowBtns: { flexDirection: 'row', gap: 10, marginTop: 14 },
  btnSm: {
    flex: 1,
    backgroundColor: adminTheme.accent,
    paddingVertical: 10,
    borderRadius: 999,
    alignItems: 'center',
  },
  btnSmTxt: { color: adminTheme.white, fontWeight: '700', fontSize: 13 },
  btnSmOut: { backgroundColor: 'transparent', borderWidth: 2, borderColor: adminTheme.accent },
  btnSmOutTxt: { color: adminTheme.accent },
});

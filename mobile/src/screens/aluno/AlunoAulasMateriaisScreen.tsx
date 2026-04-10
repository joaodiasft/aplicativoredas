import { Ionicons } from '@expo/vector-icons';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StudentTopBar } from '../../components/student/StudentTopBar';
import { useAuth } from '../../context/AuthContext';
import type { AulaAlunoStatus } from '../../mocks/alunoContext';
import { getAlunoStudentContext } from '../../mocks/alunoContext';
import type { AlunoTabParamList } from '../../navigation/roleNavTypes';
import { colors } from '../../theme/colors';

type Props = BottomTabScreenProps<AlunoTabParamList, 'AlunoTabAulas'>;

const filtros: { id: string; label: string; match: (s: AulaAlunoStatus) => boolean }[] = [
  { id: 'todas', label: 'Todas', match: () => true },
  {
    id: 'ag',
    label: 'Agendadas',
    match: (s) => s === 'agendada' || s === 'remarcada',
  },
  { id: 're', label: 'Remarcadas', match: (s) => s === 'remarcada' },
  { id: 'as', label: 'Já assistidas', match: (s) => s === 'assistida' },
];

function badgeFor(status: AulaAlunoStatus) {
  switch (status) {
    case 'agendada':
      return { txt: 'AGENDADA', bg: colors.infoSoft, fg: colors.info };
    case 'remarcada':
      return { txt: 'REMARCADA', bg: colors.primarySoft, fg: colors.primary };
    case 'assistida':
      return { txt: 'ASSISTIDA', bg: colors.successSoft, fg: colors.success };
    case 'perdida':
      return { txt: 'NÃO COMPARECEU', bg: colors.dangerSoft, fg: colors.danger };
    default:
      return { txt: 'CANCELADA', bg: colors.borderLight, fg: colors.textMuted };
  }
}

export function AlunoAulasMateriaisScreen(_props: Props) {
  const { user } = useAuth();
  const ctx = getAlunoStudentContext(user?.email);
  const [filtro, setFiltro] = useState('todas');

  const lista = useMemo(() => {
    const f = filtros.find((x) => x.id === filtro);
    if (!f) return ctx.aulasLista;
    return ctx.aulasLista.filter((a) => f.match(a.status));
  }, [ctx.aulasLista, filtro]);

  const h = ctx.heroAula;

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <StudentTopBar notifBadge />
        <Text style={styles.pageTitle}>Suas aulas</Text>
        <Text style={styles.pageSub}>
          Até 4 encontros presenciais ativos por ciclo. Após confirmar presença, a aula vai para
          “Já assistidas”. Se a data passar sem presença, some do agendamento.
        </Text>

        <View style={styles.hero}>
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeTxt}>{h.badge}</Text>
          </View>
          <Text style={styles.heroTit}>{h.titulo}</Text>
          <View style={styles.heroLine}>
            <Ionicons name="location-outline" size={16} color="rgba(255,255,255,0.95)" />
            <Text style={styles.heroMeta}> Somente presencial · {h.horario}</Text>
          </View>
          <View style={styles.heroLine}>
            <Ionicons name="calendar-outline" size={16} color="rgba(255,255,255,0.95)" />
            <Text style={styles.heroMeta}> {h.data}</Text>
          </View>
          <View style={styles.heroLine}>
            <Ionicons name="person-outline" size={16} color="rgba(255,255,255,0.95)" />
            <Text style={styles.heroMeta}> {h.professor}</Text>
          </View>
          <View style={styles.heroTurma}>
            <View style={styles.heroAvatar} />
            <Text style={styles.heroTurmaTxt}>{h.turma}</Text>
          </View>
          <Pressable
            style={styles.heroCta}
            onPress={() =>
              Alert.alert(
                'Aula presencial',
                'Sem transmissão online. Use o endereço e horário enviados pela secretaria.'
              )
            }
          >
            <Ionicons name="map-outline" size={22} color={colors.primary} />
            <Text style={styles.heroCtaTxt}> Ver informações do local</Text>
          </Pressable>
        </View>

        <Text style={styles.calTit}>Próximas 3 aulas no calendário</Text>
        <View style={styles.calRow}>
          {ctx.proximas3Aulas.length === 0 ? (
            <Text style={styles.calEmpty}>Nenhuma aula futura agendada.</Text>
          ) : (
            ctx.proximas3Aulas.map((a) => (
              <View key={a.id} style={styles.calCard}>
                <Text style={styles.calMes}>{a.mes}</Text>
                <Text style={styles.calDia}>{a.dia}</Text>
                <Text style={styles.calHora}>{a.hora}</Text>
                <Text style={styles.calCurso} numberOfLines={2}>
                  {a.titulo}
                </Text>
              </View>
            ))
          )}
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtrosScroll}>
          {filtros.map((f) => (
            <Pressable
              key={f.id}
              style={[styles.filtroChip, filtro === f.id && styles.filtroChipOn]}
              onPress={() => setFiltro(f.id)}
            >
              <Text style={[styles.filtroTxt, filtro === f.id && styles.filtroTxtOn]}>
                {f.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {lista.map((a) => {
          const b = badgeFor(a.status);
          return (
            <View key={a.id} style={styles.aulaCard}>
              <View style={styles.aulaDataCol}>
                <Text style={styles.aulaMes}>{a.mes}</Text>
                <Text style={styles.aulaDia}>{a.dia}</Text>
              </View>
              <View style={styles.aulaBody}>
                <View style={styles.aulaTop}>
                  <View style={[styles.statusPill, { backgroundColor: b.bg }]}>
                    <Text style={[styles.statusTxt, { color: b.fg }]}>{b.txt}</Text>
                  </View>
                  <Text style={styles.aulaHora}>
                    {a.hora} · {a.turmaTag}
                  </Text>
                </View>
                <Text style={styles.aulaTit}>{a.titulo}</Text>
                <Text style={styles.aulaProf}>{a.professor}</Text>
                <View style={styles.presRow}>
                  <Ionicons name="walk-outline" size={14} color={colors.textSecondary} />
                  <Text style={styles.presTxt}> {a.sala}</Text>
                </View>
                <View style={styles.aulaAcoes}>
                  {a.status === 'agendada' || a.status === 'remarcada' ? (
                    <Pressable
                      style={styles.btnPres}
                      onPress={() =>
                        Alert.alert(
                          'Presença',
                          'Demo: presença confirmada — a aula passaria para “Já assistidas”.'
                        )
                      }
                    >
                      <Text style={styles.btnPresTxt}>Registrar presença (demo)</Text>
                    </Pressable>
                  ) : null}
                  {a.status === 'assistida' ? (
                    <Text style={styles.hintOk}>Presença registrada nesta aula.</Text>
                  ) : null}
                  {a.status === 'perdida' ? (
                    <Text style={styles.hintBad}>Prazo da aula encerrado sem presença.</Text>
                  ) : null}
                  {a.status === 'cancelada' ? (
                    <Pressable
                      onPress={() =>
                        Alert.alert('Motivo', 'Aula cancelada por calendário institucional.')
                      }
                    >
                      <Text style={styles.linkCancel}>Ver motivo</Text>
                    </Pressable>
                  ) : null}
                </View>
              </View>
            </View>
          );
        })}

        <Text style={styles.matTit}>Materiais recentes</Text>
        <Text style={styles.matSub}>
          Toque para simular o download do arquivo (integração com armazenamento em produção).
        </Text>
        {ctx.materiais.map((m) => (
          <Pressable
            key={m.id}
            style={styles.matCard}
            onPress={() =>
              Alert.alert(
                'Download',
                `Ficheiro: ${m.arquivo}\n\nDemonstração — em produção abriria o PDF ou pasta de downloads.`
              )
            }
          >
            <Ionicons name="download-outline" size={24} color={colors.primary} />
            <View style={styles.matTxt}>
              <Text style={styles.matNome}>{m.titulo}</Text>
              <Text style={styles.matMeta}>
                {m.turma} · {m.atualizado}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bgPinkTint },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 18, paddingBottom: 110 },
  pageTitle: { fontSize: 26, fontWeight: '800', color: colors.text, marginTop: 8 },
  pageSub: { fontSize: 13, color: colors.textSecondary, marginTop: 8, lineHeight: 19 },
  hero: {
    backgroundColor: colors.primary,
    borderRadius: 24,
    padding: 20,
    marginTop: 18,
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
  heroBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.25)',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 999,
  },
  heroBadgeTxt: { fontSize: 10, fontWeight: '800', color: colors.white, letterSpacing: 0.5 },
  heroTit: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.white,
    marginTop: 14,
    lineHeight: 25,
  },
  heroLine: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  heroMeta: { fontSize: 14, color: 'rgba(255,255,255,0.95)' },
  heroTurma: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    backgroundColor: 'rgba(0,0,0,0.2)',
    padding: 12,
    borderRadius: 14,
    gap: 10,
  },
  heroAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  heroTurmaTxt: { flex: 1, fontSize: 13, fontWeight: '700', color: colors.white },
  heroCta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    marginTop: 16,
    paddingVertical: 14,
    borderRadius: 999,
  },
  heroCtaTxt: { fontSize: 15, fontWeight: '800', color: colors.primary },
  calTit: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.text,
    marginTop: 22,
    marginBottom: 10,
  },
  calRow: { flexDirection: 'row', gap: 10, marginBottom: 8 },
  calEmpty: { fontSize: 13, color: colors.textMuted, fontStyle: 'italic' },
  calCard: {
    flex: 1,
    backgroundColor: colors.bgCard,
    borderRadius: 16,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.borderLight,
    minWidth: 100,
  },
  calMes: { fontSize: 10, fontWeight: '800', color: colors.primary },
  calDia: { fontSize: 22, fontWeight: '800', color: colors.text },
  calHora: { fontSize: 11, color: colors.textSecondary, marginTop: 4 },
  calCurso: { fontSize: 11, fontWeight: '700', color: colors.text, marginTop: 8, lineHeight: 15 },
  filtrosScroll: { marginTop: 14, marginBottom: 8 },
  filtroChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: colors.bgGrayCard,
    marginRight: 8,
  },
  filtroChipOn: { backgroundColor: colors.primary },
  filtroTxt: { fontSize: 12, fontWeight: '700', color: colors.text },
  filtroTxtOn: { color: colors.white },
  aulaCard: {
    flexDirection: 'row',
    backgroundColor: colors.bgCard,
    borderRadius: 20,
    padding: 14,
    marginBottom: 12,
    gap: 14,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
  aulaDataCol: {
    width: 44,
    alignItems: 'center',
    paddingTop: 4,
  },
  aulaMes: { fontSize: 10, fontWeight: '800', color: colors.primary },
  aulaDia: { fontSize: 24, fontWeight: '800', color: colors.text },
  aulaBody: { flex: 1 },
  aulaTop: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  statusPill: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  statusTxt: { fontSize: 9, fontWeight: '800' },
  aulaHora: { fontSize: 12, color: colors.textSecondary, fontWeight: '600' },
  aulaTit: { fontSize: 15, fontWeight: '800', color: colors.text, marginTop: 8 },
  aulaProf: { fontSize: 13, color: colors.textSecondary, marginTop: 4 },
  presRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  presTxt: { fontSize: 12, color: colors.textSecondary },
  aulaAcoes: { marginTop: 12 },
  btnPres: {
    backgroundColor: colors.primary,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  btnPresTxt: { color: colors.white, fontWeight: '800', fontSize: 13 },
  hintOk: { fontSize: 12, fontWeight: '600', color: colors.success },
  hintBad: { fontSize: 12, fontWeight: '600', color: colors.danger },
  linkCancel: { fontSize: 13, fontWeight: '700', color: colors.danger },
  matTit: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.text,
    marginTop: 20,
  },
  matSub: { fontSize: 12, color: colors.textMuted, marginTop: 4, marginBottom: 10 },
  matCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: colors.bgCard,
    borderRadius: 16,
    padding: 14,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  matTxt: { flex: 1 },
  matNome: { fontSize: 15, fontWeight: '700', color: colors.text },
  matMeta: { fontSize: 12, color: colors.textSecondary, marginTop: 4 },
});

import { Ionicons } from '@expo/vector-icons';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { Alert, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StudentTopBar } from '../../components/student/StudentTopBar';
import { useAuth } from '../../context/AuthContext';
import { getAlunoStudentContext } from '../../mocks/alunoContext';
import type { AlunoRootStackParamList } from '../../navigation/roleNavTypes';
import type { AlunoTabParamList } from '../../navigation/roleNavTypes';
import { colors } from '../../theme/colors';

type Props = BottomTabScreenProps<AlunoTabParamList, 'AlunoTabInicio'>;

const WA_SUPORTE = 'https://wa.me/5511999999999?text=Ol%C3%A1%2C%20preciso%20de%20suporte%20no%20app%20Reda%C3%A7%C3%A3o%20Nota%20Mil';

export function AlunoInicioScreen({ navigation }: Props) {
  const { user } = useAuth();
  const rootNav = useNavigation();
  const ctx = getAlunoStudentContext(user?.email);

  function openStack(name: keyof AlunoRootStackParamList) {
    const parent = rootNav.getParent();
    if (parent && 'navigate' in parent) {
      (parent as { navigate: (n: keyof AlunoRootStackParamList) => void }).navigate(name);
    }
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <StudentTopBar notifBadge />

        <Text style={styles.welcomeTag}>SEJA BEM-VINDO(A)</Text>
        <Text style={styles.welcomeNome}>Olá, {user?.nome}.</Text>
        <Text style={styles.welcomeSub}>
          Acesso exclusivo da sua matrícula — organize seu ritmo por curso.
        </Text>

        {/* 1 — Matrícula + cursos */}
        <View style={styles.card}>
          <View style={styles.cardHeadRow}>
            <Ionicons name="id-card-outline" size={22} color={colors.primary} />
            <Text style={styles.cardKicker}>SUA MATRÍCULA</Text>
          </View>
          <Text style={styles.matriculaNum}>{user?.matricula ?? ctx.matricula}</Text>
          <Text style={styles.cardSubTit}>Cursos matriculados</Text>
          <View style={styles.chipRow}>
            {ctx.cursos.map((c) => (
              <View key={c.id} style={styles.chip}>
                <Text style={styles.chipTxt}>{c.titulo}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 2 — Próxima aula (presencial) */}
        <View style={styles.card}>
          <View style={styles.cardHeadRow}>
            <Ionicons name="school-outline" size={22} color={colors.primary} />
            <Text style={styles.cardKicker}>PRÓXIMA AULA · PRESENCIAL</Text>
          </View>
          <Text style={styles.cardTit}>{ctx.proximaAula.titulo}</Text>
          <Text style={styles.cardMeta}>
            {ctx.proximaAula.turma} · {ctx.proximaAula.sala}
          </Text>
          <View style={styles.metaLine}>
            <Ionicons name="calendar-outline" size={15} color={colors.textSecondary} />
            <Text style={styles.metaTxt}> {ctx.proximaAula.dataLabel}</Text>
          </View>
          <View style={styles.metaLine}>
            <Ionicons name="time-outline" size={15} color={colors.textSecondary} />
            <Text style={styles.metaTxt}> {ctx.proximaAula.horario}</Text>
          </View>
          <View style={styles.metaLine}>
            <Ionicons name="person-outline" size={15} color={colors.textSecondary} />
            <Text style={styles.metaTxt}> {ctx.proximaAula.professor}</Text>
          </View>
          <Pressable
            style={styles.btnPrimary}
            onPress={() => navigation.navigate('AlunoTabAulas')}
          >
            <Text style={styles.btnPrimaryTxt}>Ver agenda de aulas</Text>
            <Ionicons name="arrow-forward" size={18} color={colors.white} />
          </Pressable>
        </View>

        {/* 3 — Redações (só com matrícula em redação) */}
        {ctx.matriculadoRedacao && ctx.minhaRedacao ? (
          <View style={[styles.card, styles.cardTint]}>
            <View style={styles.cardHeadRow}>
              <Ionicons name="create-outline" size={22} color={colors.burgundyLogo} />
              <Text style={styles.cardKicker}>MINHAS REDAÇÕES ENVIADAS</Text>
            </View>
            <Text style={styles.cardTit}>Última correção</Text>
            <View style={styles.notaPill}>
              <Text style={styles.notaPillTxt}>NOTA {ctx.minhaRedacao.ultimaNota}</Text>
            </View>
            <Text style={styles.cardMeta}>{ctx.minhaRedacao.tema}</Text>
            <View style={styles.rowBtns}>
              <Pressable style={styles.btnOutline}>
                <Text style={styles.btnOutlineTxt}>Ver feedback</Text>
              </Pressable>
              <Pressable style={styles.btnMagentaSm}>
                <Text style={styles.btnMagentaSmTxt}>Novo envio</Text>
              </Pressable>
            </View>
          </View>
        ) : null}

        {/* 4 — Comunicados */}
        <View style={styles.card}>
          <View style={styles.cardHeadRow}>
            <Ionicons name="megaphone-outline" size={22} color={colors.warning} />
            <Text style={styles.cardKicker}>COMUNICADOS IMPORTANTES</Text>
          </View>
          <Text style={styles.comunicadoBody}>{ctx.comunicadoImportante}</Text>
          <Pressable style={styles.btnOutlineFull} onPress={() => openStack('AlunoMural')}>
            <Text style={styles.btnOutlineTxt}>Abrir mural completo</Text>
          </Pressable>
        </View>

        {/* 5 — Financeiro */}
        <View style={styles.card}>
          <View style={styles.cardHeadRow}>
            <Ionicons name="wallet-outline" size={22} color={colors.primary} />
            <Text style={styles.cardKicker}>FINANCEIRO</Text>
          </View>
          <Text style={styles.cardTit}>Próximo vencimento</Text>
          <Text style={styles.vencData}>{ctx.resumoFinanceiroLinha.proximoVencimento}</Text>
          <Text style={styles.finRef}>{ctx.resumoFinanceiroLinha.ref}</Text>
          <Text style={styles.finValor}>{ctx.resumoFinanceiroLinha.valor}</Text>
          <Pressable
            style={styles.btnPix}
            onPress={() =>
              Alert.alert(
                'Pix (demonstração)',
                `Código simulado:\n\n${ctx.resumoFinanceiroLinha.pixCopiaCola}`
              )
            }
          >
            <Text style={styles.btnPixTxt}>Copiar Pix copia e cola</Text>
          </Pressable>
          <Pressable onPress={() => navigation.navigate('AlunoTabFinanceiro')}>
            <Text style={styles.linkVer}>Ver financeiro</Text>
          </Pressable>
        </View>

        {/* 6 — Frequência por curso */}
        <View style={styles.card}>
          <View style={styles.cardHeadRow}>
            <Ionicons name="pie-chart-outline" size={22} color={colors.success} />
            <Text style={styles.cardKicker}>FREQUÊNCIA POR CURSO</Text>
          </View>
          {ctx.freqPorCurso.map((f) => (
            <View key={f.curso} style={styles.freqRow}>
              <Text style={styles.freqNome}>{f.curso}</Text>
              <Text style={styles.freqPct}>{f.percent}%</Text>
              <View style={styles.freqTrack}>
                <View style={[styles.freqFill, { width: `${Math.min(f.percent, 100)}%` }]} />
              </View>
            </View>
          ))}
          <Pressable onPress={() => navigation.navigate('AlunoTabFrequencia')}>
            <Text style={styles.linkVer}>Ver frequência detalhada</Text>
          </Pressable>
        </View>

        <Text style={styles.secTit}>Acesso rápido</Text>
        <View style={styles.quickRow}>
          <Pressable
            style={styles.quickTile}
            onPress={() => navigation.navigate('AlunoTabAulas')}
          >
            <View style={styles.quickIconWrap}>
              <Ionicons name="cloud-download-outline" size={26} color={colors.primary} />
            </View>
            <Text style={styles.quickLabel}>MATERIAL</Text>
          </Pressable>
          <Pressable style={styles.quickTile} onPress={() => openStack('AlunoMural')}>
            <View style={styles.quickIconWrap}>
              <Ionicons name="newspaper-outline" size={26} color={colors.primary} />
            </View>
            <Text style={styles.quickLabel}>MURAL</Text>
          </Pressable>
          <Pressable
            style={styles.quickTile}
            onPress={() => void Linking.openURL(WA_SUPORTE)}
          >
            <View style={styles.quickIconWrap}>
              <Ionicons name="logo-whatsapp" size={26} color={colors.success} />
            </View>
            <Text style={styles.quickLabel}>SUPORTE</Text>
          </Pressable>
        </View>

        <Text style={styles.galeriaTitulo}>Destaques Redação Nota Mil</Text>
        {ctx.galeria.map((item) => (
          <Pressable
            key={item.id}
            style={[styles.galeriaCard, { backgroundColor: item.tone }]}
          >
            <Text style={styles.galeriaSub}>{item.subtitulo}</Text>
            <Text style={styles.galeriaCardTitulo}>{item.titulo}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bgPinkTint },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 110 },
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
    marginBottom: 22,
  },
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: 22,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 3,
  },
  cardTint: { backgroundColor: colors.primarySoft, borderColor: colors.primarySoft2 },
  cardHeadRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10 },
  cardKicker: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.textMuted,
    letterSpacing: 0.6,
  },
  matriculaNum: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text,
    letterSpacing: 1,
  },
  cardSubTit: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textSecondary,
    marginTop: 14,
    marginBottom: 8,
  },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  chipTxt: { fontSize: 12, fontWeight: '700', color: colors.primaryDark },
  cardTit: { fontSize: 17, fontWeight: '800', color: colors.text, lineHeight: 23 },
  cardMeta: { fontSize: 13, color: colors.textSecondary, marginTop: 8, lineHeight: 19 },
  metaLine: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  metaTxt: { fontSize: 13, color: colors.textSecondary },
  btnPrimary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: colors.primary,
    marginTop: 16,
    paddingVertical: 14,
    borderRadius: 999,
  },
  btnPrimaryTxt: { fontSize: 14, fontWeight: '800', color: colors.white },
  notaPill: {
    alignSelf: 'flex-start',
    backgroundColor: colors.success,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    marginTop: 10,
  },
  notaPillTxt: { fontSize: 11, fontWeight: '800', color: colors.white },
  rowBtns: { flexDirection: 'row', gap: 10, marginTop: 16 },
  btnOutline: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    alignItems: 'center',
  },
  btnOutlineTxt: { fontSize: 13, fontWeight: '700', color: colors.text },
  btnMagentaSm: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: colors.primary,
    alignItems: 'center',
  },
  btnMagentaSmTxt: { fontSize: 13, fontWeight: '700', color: colors.white },
  comunicadoBody: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 21,
    marginBottom: 12,
  },
  btnOutlineFull: {
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: 'center',
  },
  vencData: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.primary,
    marginTop: 6,
  },
  finRef: { fontSize: 13, color: colors.textSecondary, marginTop: 8 },
  finValor: { fontSize: 18, fontWeight: '800', color: colors.text, marginTop: 4 },
  btnPix: {
    marginTop: 14,
    backgroundColor: colors.bgGrayCard,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  btnPixTxt: { fontSize: 13, fontWeight: '700', color: colors.textSecondary },
  linkVer: {
    marginTop: 12,
    fontSize: 13,
    fontWeight: '800',
    color: colors.primary,
    textAlign: 'center',
  },
  freqRow: { marginTop: 14 },
  freqNome: { fontSize: 13, fontWeight: '700', color: colors.text },
  freqPct: {
    position: 'absolute',
    right: 0,
    top: 0,
    fontSize: 14,
    fontWeight: '800',
    color: colors.primary,
  },
  freqTrack: {
    height: 8,
    backgroundColor: colors.borderLight,
    borderRadius: 4,
    marginTop: 22,
    overflow: 'hidden',
  },
  freqFill: { height: '100%', backgroundColor: colors.success, borderRadius: 4 },
  secTit: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.textMuted,
    letterSpacing: 0.8,
    marginBottom: 12,
    marginTop: 8,
  },
  quickRow: { flexDirection: 'row', gap: 10, marginBottom: 24 },
  quickTile: {
    flex: 1,
    backgroundColor: colors.bgCard,
    borderRadius: 18,
    paddingVertical: 16,
    paddingHorizontal: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.borderLight,
    minWidth: 0,
  },
  quickIconWrap: { marginBottom: 8 },
  quickLabel: { fontSize: 10, fontWeight: '800', color: colors.text, textAlign: 'center' },
  galeriaTitulo: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 14,
  },
  galeriaCard: {
    borderRadius: 22,
    padding: 20,
    minHeight: 112,
    marginBottom: 12,
    justifyContent: 'flex-end',
  },
  galeriaSub: {
    fontSize: 11,
    fontWeight: '700',
    color: 'rgba(255,255,255,0.88)',
    textTransform: 'uppercase',
  },
  galeriaCardTitulo: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.white,
    marginTop: 6,
    lineHeight: 23,
    textShadowColor: 'rgba(0,0,0,0.35)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 6,
  },
});

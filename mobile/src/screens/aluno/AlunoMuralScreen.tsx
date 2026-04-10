import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { getAlunoStudentContext } from '../../mocks/alunoContext';
import { alunoMuralItens } from '../../mocks/alunoMock';
import { colors } from '../../theme/colors';

export function AlunoMuralScreen() {
  const { user } = useAuth();
  const ctx = getAlunoStudentContext(user?.email);
  const [filtroMural, setFiltroMural] = useState<'todos' | 'eventos'>('todos');

  const cronograma = useMemo(() => {
    if (filtroMural === 'eventos') return [];
    return alunoMuralItens.filter((i) => i.tipo === 'padrao' || i.tipo === 'comunicado');
  }, [filtroMural]);

  const destaques = alunoMuralItens.filter((i) => i.tipo === 'live' || i.tipo === 'urgente');

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Mural de avisos</Text>
        <Text style={styles.sub}>
          Comunicados oficiais, eventos e materiais — personalizado aos seus cursos:{' '}
          {ctx.cursos.map((c) => c.titulo).join(' · ')}.
        </Text>

        <View style={styles.secHeader}>
          <Ionicons name="pin" size={18} color={colors.primary} />
          <Text style={styles.secTit}>DESTAQUES</Text>
        </View>

        {destaques.map((item) => {
          if (item.tipo === 'live') {
            return (
              <View key={item.id} style={styles.cardLive}>
                <View style={styles.liveRow}>
                  <Ionicons name="play-circle" size={32} color={colors.white} />
                  <View style={styles.liveTextCol}>
                    <Text style={styles.liveTag}>AO VIVO / EVENTO</Text>
                    <Text style={styles.liveTit}>{item.titulo}</Text>
                    <Text style={styles.liveTxt}>{item.texto}</Text>
                    <Text style={styles.liveFoot}>{item.cta}</Text>
                  </View>
                </View>
              </View>
            );
          }
          return (
            <View key={item.id} style={styles.cardUrg}>
              <View style={styles.rowTop}>
                <View style={styles.badgeUrg}>
                  <Text style={styles.badgeUrgTxt}>URGENTE</Text>
                </View>
                <Text style={styles.tempo}>{item.tempo}</Text>
              </View>
              <Text style={styles.cardTit}>{item.titulo}</Text>
              <Text style={styles.cardTxt}>{item.texto}</Text>
              <Pressable style={styles.btnMag} onPress={() => Alert.alert('Detalhes', item.titulo)}>
                <Text style={styles.btnMagTxt}>{item.cta}</Text>
              </Pressable>
            </View>
          );
        })}

        <View style={styles.cronoHead}>
          <Ionicons name="grid-outline" size={18} color={colors.text} />
          <Text style={styles.cronoTit}>CRONOGRAMA & AVISOS</Text>
        </View>
        <View style={styles.toggleRow}>
          <Pressable
            style={[styles.toggleChip, filtroMural === 'todos' && styles.toggleOn]}
            onPress={() => setFiltroMural('todos')}
          >
            <Text style={[styles.toggleTxt, filtroMural === 'todos' && styles.toggleTxtOn]}>
              Todos
            </Text>
          </Pressable>
          <Pressable
            style={[styles.toggleChip, filtroMural === 'eventos' && styles.toggleOn]}
            onPress={() => setFiltroMural('eventos')}
          >
            <Text style={[styles.toggleTxt, filtroMural === 'eventos' && styles.toggleTxtOn]}>
              Eventos
            </Text>
          </Pressable>
        </View>

        {filtroMural === 'eventos' ? (
          <Text style={styles.hintFiltro}>
            Eventos e avisos urgentes estão na secção Destaques acima.
          </Text>
        ) : null}

        {cronograma.map((item) => {
          if (item.tipo === 'comunicado') {
            return (
              <View key={item.id} style={styles.cardQuote}>
                <Text style={styles.quoteMark}>“</Text>
                <Text style={styles.quoteTxt}>{item.texto}</Text>
                <Text style={styles.quoteFoot}>{item.cta}</Text>
              </View>
            );
          }
          return (
            <View key={item.id} style={styles.cardWhite}>
              {item.tempo ? (
                <Text style={styles.cardMeta}>{item.tempo}</Text>
              ) : null}
              <Text style={styles.cardTit}>{item.titulo}</Text>
              <Text style={styles.cardTxt}>{item.texto}</Text>
              {item.cta ? (
                <Pressable onPress={() => Alert.alert('Mural', item.cta ?? '')}>
                  <Text style={styles.link}>{item.cta}</Text>
                </Pressable>
              ) : null}
            </View>
          );
        })}

        <View style={styles.sugestao}>
          <Ionicons name="chatbubble-ellipses-outline" size={26} color={colors.primary} />
          <Text style={styles.sugTit}>Faltou algum aviso?</Text>
          <Text style={styles.sugSub}>Fale com a coordenação ou use o suporte no WhatsApp.</Text>
          <Pressable onPress={() => Alert.alert('Sugerir', 'Canal em breve.')}>
            <Text style={styles.link}>Sugerir aviso</Text>
          </Pressable>
        </View>
      </ScrollView>

      <Pressable
        style={styles.fab}
        onPress={() => Alert.alert('Novo aviso', 'Disponível para equipe (demo).')}
      >
        <Ionicons name="add" size={28} color={colors.white} />
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bgPinkTint },
  content: { padding: 18, paddingBottom: 88 },
  title: { fontSize: 24, fontWeight: '800', color: colors.text },
  sub: { fontSize: 14, color: colors.textSecondary, lineHeight: 21, marginTop: 8, marginBottom: 20 },
  secHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  secTit: { fontSize: 12, fontWeight: '800', color: colors.textMuted, letterSpacing: 1 },
  cardLive: {
    backgroundColor: colors.primary,
    borderRadius: 22,
    padding: 20,
    marginBottom: 14,
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 8,
  },
  liveRow: { flexDirection: 'row', gap: 14 },
  liveTextCol: { flex: 1 },
  liveTag: { fontSize: 10, fontWeight: '800', color: 'rgba(255,255,255,0.85)', letterSpacing: 0.8 },
  liveTit: { fontSize: 18, fontWeight: '800', color: colors.white, marginTop: 6 },
  liveTxt: { fontSize: 14, color: 'rgba(255,255,255,0.92)', marginTop: 8, lineHeight: 20 },
  liveFoot: { fontSize: 12, color: 'rgba(255,255,255,0.88)', marginTop: 12, fontWeight: '700' },
  cardUrg: {
    backgroundColor: colors.bgCard,
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colors.primarySoft2,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 10,
    elevation: 3,
  },
  rowTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  badgeUrg: {
    backgroundColor: colors.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeUrgTxt: { fontSize: 10, fontWeight: '800', color: colors.primary },
  tempo: { fontSize: 11, color: colors.textMuted },
  cardTit: { fontSize: 17, fontWeight: '800', color: colors.text, marginTop: 12 },
  cardTxt: { fontSize: 14, color: colors.textSecondary, marginTop: 8, lineHeight: 21 },
  btnMag: {
    marginTop: 14,
    backgroundColor: colors.primary,
    paddingVertical: 12,
    borderRadius: 999,
    alignItems: 'center',
  },
  btnMagTxt: { color: colors.white, fontWeight: '800' },
  cronoHead: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8, marginBottom: 12 },
  cronoTit: { fontSize: 12, fontWeight: '800', color: colors.textMuted, letterSpacing: 0.5 },
  toggleRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  toggleChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: colors.bgCard,
    borderWidth: 1,
    borderColor: colors.border,
  },
  toggleOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  toggleTxt: { fontSize: 13, fontWeight: '700', color: colors.textSecondary },
  toggleTxtOn: { color: colors.white },
  cardWhite: {
    backgroundColor: colors.bgCard,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.borderLight,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
  cardMeta: { fontSize: 11, fontWeight: '700', color: colors.textMuted },
  cardQuote: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 22,
    marginBottom: 12,
  },
  quoteMark: { fontSize: 42, fontWeight: '200', color: 'rgba(255,255,255,0.35)', lineHeight: 44 },
  quoteTxt: {
    fontSize: 16,
    fontStyle: 'italic',
    color: colors.white,
    lineHeight: 24,
    marginTop: -8,
  },
  quoteFoot: {
    fontSize: 11,
    fontWeight: '800',
    color: 'rgba(255,255,255,0.85)',
    marginTop: 14,
    letterSpacing: 0.5,
  },
  link: {
    marginTop: 12,
    fontSize: 12,
    fontWeight: '800',
    color: colors.primary,
    letterSpacing: 0.5,
  },
  sugestao: {
    marginTop: 16,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: colors.border,
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
    backgroundColor: colors.bgCard,
  },
  sugTit: { fontSize: 16, fontWeight: '800', color: colors.text, marginTop: 10, textAlign: 'center' },
  sugSub: { fontSize: 13, color: colors.textSecondary, marginTop: 6, textAlign: 'center', lineHeight: 19 },
  hintFiltro: {
    fontSize: 13,
    color: colors.textMuted,
    fontStyle: 'italic',
    marginBottom: 12,
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 28,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primaryDark,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 10,
  },
});

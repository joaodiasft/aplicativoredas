import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import type { ComponentProps } from 'react';
import { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { getAlunoStudentContext } from '../../mocks/alunoContext';
import { alunoNotificacoes } from '../../mocks/alunoMock';
import { getExpoPushTokenForDevice, sendTestPushToThisDevice } from '../../notifications/expoPush';
import { scheduleTestLocalNotification } from '../../notifications/notificationsSetup';
import { colors } from '../../theme/colors';

type FiltroId = 'tudo' | 'aula' | 'redacao' | 'freq' | 'fin' | 'comunicado';

const filtros: { id: FiltroId; label: string }[] = [
  { id: 'tudo', label: 'Tudo' },
  { id: 'aula', label: 'Aulas' },
  { id: 'redacao', label: 'Redação' },
  { id: 'freq', label: 'Frequência' },
  { id: 'fin', label: 'Financeiro' },
  { id: 'comunicado', label: 'Avisos' },
];

const accentLinha: Record<string, string> = {
  redacao: colors.primary,
  aula: colors.info,
  freq: '#6A1B9A',
  fin: colors.success,
  comunicado: colors.warning,
};

const iconBg: Record<string, string> = {
  redacao: colors.primarySoft,
  aula: colors.infoSoft,
  freq: '#F3E5F5',
  fin: colors.successSoft,
  comunicado: colors.warningSoft,
};

function iconFor(tipo: string): ComponentProps<typeof Ionicons>['name'] {
  if (tipo === 'redacao') return 'document-text-outline';
  if (tipo === 'aula') return 'school-outline';
  if (tipo === 'freq') return 'calendar-outline';
  if (tipo === 'fin') return 'wallet-outline';
  return 'megaphone-outline';
}

export function AlunoNotificacoesScreen() {
  const { user } = useAuth();
  const ctx = getAlunoStudentContext(user?.email);
  const [tab, setTab] = useState<FiltroId>('tudo');
  const [pushBusy, setPushBusy] = useState(false);

  const lista = useMemo(() => {
    if (tab === 'tudo') return alunoNotificacoes;
    return alunoNotificacoes.filter((n) => n.tipo === tab);
  }, [tab]);

  async function onExpoPushTest() {
    setPushBusy(true);
    try {
      const r = await sendTestPushToThisDevice();
      if (r.ok) {
        Alert.alert(
          'Push Expo',
          'Pedido enviado. Coloca a app em segundo plano para veres o alerta na bandeja.'
        );
      } else {
        Alert.alert('Push Expo', r.message);
      }
    } finally {
      setPushBusy(false);
    }
  }

  async function onCopyPushToken() {
    setPushBusy(true);
    try {
      const token = await getExpoPushTokenForDevice();
      await Clipboard.setStringAsync(token);
      Alert.alert('Token push', 'Copiado.');
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      if (msg === 'MISSING_PROJECT_ID') {
        Alert.alert(
          'Project ID em falta',
          'npx expo login && npx eas init na pasta mobile, ou EXPO_PUBLIC_EAS_PROJECT_ID no .env.'
        );
      } else {
        Alert.alert('Token push', msg);
      }
    } finally {
      setPushBusy(false);
    }
  }

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.headBlock}>
          <Text style={styles.title}>Central de notificações</Text>
          <Text style={styles.sub}>
            Olá, {user?.nome?.split(' ')[0] ?? 'aluno'}. Aqui reúne correções, aulas, frequência e
            financeiro — filtrado por tipo.
          </Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabsScroll}
        >
          {filtros.map((f) => (
            <Pressable
              key={f.id}
              style={[styles.tab, tab === f.id && styles.tabOn]}
              onPress={() => setTab(f.id)}
            >
              <Text style={[styles.tabTxt, tab === f.id && styles.tabTxtOn]}>{f.label}</Text>
              {tab === f.id ? <View style={styles.tabDot} /> : null}
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.countRow}>
          <Text style={styles.countTxt}>
            {lista.length} {lista.length === 1 ? 'notificação' : 'notificações'}
            {tab !== 'tudo' ? ` · filtro ativo` : ''}
          </Text>
        </View>

        {lista.map((n) => (
          <Pressable
            key={n.id}
            style={[styles.card, { borderLeftColor: accentLinha[n.tipo] ?? colors.primary }]}
            onPress={() => Alert.alert(n.titulo, n.corpo)}
          >
            <View style={styles.cardInner}>
              <View style={[styles.iconC, { backgroundColor: iconBg[n.tipo] ?? colors.borderLight }]}>
                <Ionicons
                  name={iconFor(n.tipo)}
                  size={22}
                  color={n.tipo === 'aula' ? colors.info : colors.primary}
                />
              </View>
              <View style={styles.cardMain}>
                <View style={styles.cardHead}>
                  <Text style={styles.cat}>{n.categoria}</Text>
                  <Text style={styles.tempo}>{n.tempo}</Text>
                </View>
                <Text style={styles.tit}>{n.titulo}</Text>
                <Text style={styles.corpo} numberOfLines={4}>
                  {n.corpo}
                </Text>
                {n.nota ? (
                  <View style={styles.notaBadge}>
                    <Text style={styles.notaTxt}>NOTA {n.nota}</Text>
                  </View>
                ) : null}
                <Text style={styles.verMais}>Toque para detalhes</Text>
              </View>
            </View>
          </Pressable>
        ))}

        <View style={styles.destaque}>
          <View style={styles.destTop}>
            <Ionicons name="megaphone-outline" size={20} color={colors.primary} />
            <Text style={styles.destCat}>COMUNICADO GERAL</Text>
          </View>
          <Text style={styles.destTit}>Simulado Nacional: inscrições abertas</Text>
          <Text style={styles.destTxt}>
            Inclui correção TRI e devolutiva — alunos {ctx.matriculadoRedacao ? 'de redação' : ''}{' '}
            têm prioridade na lista de espera para mentoria.
          </Text>
          <Pressable
            style={styles.destBtn}
            onPress={() => Alert.alert('Simulado', 'Fluxo de inscrição (demonstração).')}
          >
            <Text style={styles.destBtnTxt}>INSCREVER-SE AGORA</Text>
          </Pressable>
        </View>

        {__DEV__ ? (
          <View style={styles.devBox}>
            <Text style={styles.devTit}>Ferramentas de desenvolvimento</Text>
            <Pressable style={styles.devTest} onPress={() => void scheduleTestLocalNotification(3)}>
              <Text style={styles.devTestTxt}>Notificação local (3 s)</Text>
            </Pressable>
            <Pressable
              style={[styles.devTest, styles.devTestPrimary]}
              onPress={() => void onExpoPushTest()}
              disabled={pushBusy}
            >
              {pushBusy ? (
                <ActivityIndicator color={colors.white} />
              ) : (
                <Text style={styles.devTestTxtOn}>Push Expo para este telemóvel</Text>
              )}
            </Pressable>
            <Pressable style={styles.devTest} onPress={() => void onCopyPushToken()} disabled={pushBusy}>
              <Text style={styles.devTestTxt}>Copiar token push</Text>
            </Pressable>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bgPinkTint },
  content: { paddingHorizontal: 18, paddingTop: 8, paddingBottom: 36 },
  headBlock: { marginBottom: 18 },
  title: { fontSize: 24, fontWeight: '800', color: colors.text, letterSpacing: -0.3 },
  sub: { fontSize: 14, color: colors.textSecondary, marginTop: 8, lineHeight: 21 },
  tabsScroll: { gap: 8, paddingBottom: 6 },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: colors.bgCard,
    marginRight: 8,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  tabOn: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  tabTxt: { fontSize: 12, fontWeight: '800', color: colors.textSecondary },
  tabTxtOn: { color: colors.white },
  tabDot: {
    position: 'absolute',
    bottom: 4,
    alignSelf: 'center',
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.white,
  },
  countRow: { marginBottom: 12 },
  countTxt: { fontSize: 12, fontWeight: '600', color: colors.textMuted },
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: 20,
    marginBottom: 12,
    borderLeftWidth: 5,
    overflow: 'hidden',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 4,
  },
  cardInner: { flexDirection: 'row', padding: 16, gap: 14 },
  iconC: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardMain: { flex: 1 },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cat: { fontSize: 10, fontWeight: '800', color: colors.primary, letterSpacing: 0.6 },
  tempo: { fontSize: 11, color: colors.textMuted },
  tit: { fontSize: 17, fontWeight: '800', color: colors.text, marginTop: 8, lineHeight: 22 },
  corpo: { fontSize: 14, color: colors.textSecondary, marginTop: 6, lineHeight: 20 },
  notaBadge: {
    alignSelf: 'flex-start',
    marginTop: 10,
    backgroundColor: colors.successSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  notaTxt: { fontSize: 11, fontWeight: '800', color: colors.success },
  verMais: { fontSize: 11, fontWeight: '700', color: colors.primary, marginTop: 10 },
  destaque: {
    backgroundColor: colors.bgCard,
    borderRadius: 22,
    padding: 20,
    marginTop: 8,
    borderWidth: 1,
    borderColor: colors.primarySoft2,
  },
  destTop: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  destCat: { fontSize: 11, fontWeight: '800', color: colors.primary, letterSpacing: 0.5 },
  destTit: { fontSize: 18, fontWeight: '800', color: colors.text, marginTop: 10 },
  destTxt: { fontSize: 14, color: colors.textSecondary, marginTop: 8, lineHeight: 21 },
  destBtn: {
    marginTop: 16,
    backgroundColor: colors.primary,
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: 'center',
  },
  destBtnTxt: { color: colors.white, fontWeight: '800', fontSize: 14 },
  devBox: { marginTop: 28, gap: 10 },
  devTit: { fontSize: 12, fontWeight: '800', color: colors.textMuted, marginBottom: 4 },
  devTest: {
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
  },
  devTestPrimary: {
    borderStyle: 'solid',
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  devTestTxt: { fontSize: 13, color: colors.textMuted, fontWeight: '600' },
  devTestTxtOn: { fontSize: 13, color: colors.white, fontWeight: '700' },
});

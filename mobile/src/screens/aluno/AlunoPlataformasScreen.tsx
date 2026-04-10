import { Ionicons } from '@expo/vector-icons';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { alunoPlataformas } from '../../mocks/alunoMock';
import { colors } from '../../theme/colors';

export function AlunoPlataformasScreen() {
  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.tit}>Acesse suas ferramentas complementares</Text>
        <Text style={styles.sub}>
          Gerenciamos suas credenciais para que você foque apenas no seu aprendizado.
        </Text>

        {alunoPlataformas.map((p) => (
          <View key={p.id} style={styles.card}>
            <View style={styles.cardTop}>
              <View style={styles.iconW}>
                <Ionicons name={p.icon} size={22} color={colors.burgundyLogo} />
              </View>
              <View style={styles.cardHead}>
                <Text style={styles.nome}>{p.titulo}</Text>
                <Text style={styles.url}>{p.link}</Text>
              </View>
              <Ionicons name="lock-closed-outline" size={18} color={colors.textMuted} />
            </View>
            {p.gerenciado ? (
              <Text style={styles.ger}>GERENCIADO PELA ADMIN</Text>
            ) : null}
            <View style={styles.credBox}>
              <View style={styles.credRow}>
                <Text style={styles.credLab}>EMAIL</Text>
                <Text style={styles.credVal}>{p.email}</Text>
              </View>
              <View style={styles.credRow}>
                <Text style={styles.credLab}>SENHA</Text>
                <Text style={styles.credVal}>{p.senha}</Text>
              </View>
            </View>
          </View>
        ))}

        <View style={styles.banner}>
          <Text style={styles.bannerTit}>Precisa de ajuda?</Text>
          <Text style={styles.bannerSub}>
            Nossa equipe auxilia com acesso às plataformas externas.
          </Text>
          <Pressable style={styles.bannerBtn} onPress={() => Alert.alert('Suporte', 'Canal em breve.')}>
            <Text style={styles.bannerBtnTxt}>Falar com Suporte</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  content: { padding: 18, paddingBottom: 40 },
  tit: { fontSize: 22, fontWeight: '800', color: colors.text },
  sub: { fontSize: 14, color: colors.textSecondary, marginTop: 10, lineHeight: 21 },
  card: {
    backgroundColor: colors.bgCard,
    borderRadius: 20,
    padding: 16,
    marginTop: 14,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
  },
  cardTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  iconW: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardHead: { flex: 1 },
  nome: { fontSize: 17, fontWeight: '800', color: colors.text },
  url: { fontSize: 13, color: colors.primary, marginTop: 4, fontWeight: '600' },
  ger: { fontSize: 10, fontWeight: '800', color: colors.textMuted, marginTop: 10 },
  credBox: {
    marginTop: 14,
    backgroundColor: colors.bg,
    borderRadius: 12,
    padding: 12,
  },
  credRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderLight,
  },
  credLab: { fontSize: 11, fontWeight: '800', color: colors.textMuted },
  credVal: { fontSize: 13, fontWeight: '600', color: colors.text },
  banner: {
    marginTop: 24,
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 22,
  },
  bannerTit: { fontSize: 18, fontWeight: '800', color: colors.white },
  bannerSub: { fontSize: 14, color: 'rgba(255,255,255,0.9)', marginTop: 8, lineHeight: 20 },
  bannerBtn: {
    marginTop: 16,
    backgroundColor: colors.white,
    paddingVertical: 14,
    borderRadius: 999,
    alignItems: 'center',
  },
  bannerBtnTxt: { fontSize: 15, fontWeight: '800', color: colors.primary },
});

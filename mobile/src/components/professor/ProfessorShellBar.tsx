import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { colors } from '../../theme/colors';
import { logoutToLogin } from '../../navigation/logoutToWelcome';

type Props = {
  subtitulo?: string;
};

export function ProfessorShellBar({ subtitulo }: Props) {
  const { user, signOut } = useAuth();

  return (
    <View style={styles.wrap}>
      <View style={styles.left}>
        <Text style={styles.marca}>
          Redação <Text style={styles.marcaBold}>Nota Mil</Text>
        </Text>
        <Text style={styles.nome}>{user?.nome}</Text>
        {subtitulo ? <Text style={styles.sub}>{subtitulo}</Text> : null}
      </View>
      <Pressable
        style={({ pressed }) => [styles.sair, pressed && { opacity: 0.85 }]}
        onPress={() => logoutToLogin(signOut)}
      >
        <Ionicons name="log-out-outline" size={20} color={colors.primary} />
        <Text style={styles.sairTxt}>Sair</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 14,
    backgroundColor: colors.bgCard,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  left: { flex: 1, paddingRight: 12 },
  marca: { fontSize: 13, fontWeight: '700', color: colors.burgundyLogo },
  marcaBold: { fontWeight: '800', color: colors.primary },
  nome: { fontSize: 16, fontWeight: '800', color: colors.text, marginTop: 4 },
  sub: { fontSize: 12, color: colors.textSecondary, marginTop: 4 },
  sair: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: colors.primarySoft,
  },
  sairTxt: { fontSize: 13, fontWeight: '700', color: colors.primary },
});

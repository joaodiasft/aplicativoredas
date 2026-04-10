import { Ionicons } from '@expo/vector-icons';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/colors';

type Props = {
  /** Rótulo curto à direita (ex.: Admin) */
  tag?: string;
  onSair: () => void;
};

export function AdminTopBar({ tag = 'Admin', onSair }: Props) {
  return (
    <View style={styles.row}>
      <Pressable
        style={styles.iconBtn}
        hitSlop={10}
        onPress={() => Alert.alert('Menu', 'Menu administrativo em uma próxima versão.')}
      >
        <Ionicons name="menu" size={26} color={colors.burgundyLogo} />
      </Pressable>
      <Text style={styles.logo}>
        Redação <Text style={styles.logoBold}>Nota Mil</Text>
      </Text>
      <Pressable style={styles.rightWrap} hitSlop={8} onPress={onSair}>
        <Ionicons name="log-out-outline" size={22} color={colors.text} />
        <Text style={styles.tag}>{tag}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    marginBottom: 6,
  },
  iconBtn: { padding: 8, width: 44, alignItems: 'center' },
  logo: {
    flex: 1,
    textAlign: 'center',
    fontSize: 15,
    fontWeight: '600',
    color: colors.burgundyLogo,
  },
  logoBold: { fontWeight: '800' },
  rightWrap: { width: 56, alignItems: 'center', paddingVertical: 6 },
  tag: {
    fontSize: 9,
    fontWeight: '800',
    color: colors.textMuted,
    marginTop: 2,
    letterSpacing: 0.3,
  },
});

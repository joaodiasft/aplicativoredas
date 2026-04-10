import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/colors';

type Props = {
  /** Mostrar ponto vermelho no sino (mock) */
  notifBadge?: boolean;
};

export function StudentTopBar({ notifBadge }: Props) {
  const navigation = useNavigation();

  function goNotif() {
    const parent = navigation.getParent();
    if (parent && 'navigate' in parent) {
      (parent as { navigate: (n: string) => void }).navigate('AlunoNotificacoes');
    }
  }

  return (
    <View style={styles.row}>
      <Pressable
        style={styles.iconBtn}
        hitSlop={10}
        onPress={() => Alert.alert('Menu', 'Menu lateral em uma próxima versão.')}
      >
        <Ionicons name="menu" size={26} color={colors.burgundyLogo} />
      </Pressable>
      <Text style={styles.logo}>
        Redação <Text style={styles.logoBold}>Nota Mil</Text>
      </Text>
      <Pressable style={styles.iconBtn} hitSlop={10} onPress={goNotif}>
        <View>
          <Ionicons name="notifications-outline" size={24} color={colors.text} />
          {notifBadge ? <View style={styles.badgeDot} /> : null}
        </View>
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
  badgeDot: {
    position: 'absolute',
    top: 0,
    right: 2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.danger,
  },
});

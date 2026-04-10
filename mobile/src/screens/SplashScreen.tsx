import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';
import { colors } from '../theme/colors';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

const splashBurgundy = '#A51C44';

export function SplashScreen({ navigation }: Props) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 0.32,
      duration: 1800,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  useEffect(() => {
    const t = setTimeout(() => {
      navigation.replace('Login');
    }, 2400);
    return () => clearTimeout(t);
  }, [navigation]);

  const barW = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.container}>
      <View style={styles.wmTop} pointerEvents="none">
        <Ionicons name="brush-outline" size={200} color={colors.text} />
      </View>
      <View style={styles.wmBottom} pointerEvents="none">
        <Ionicons name="book-outline" size={180} color={colors.text} />
      </View>

      <View style={styles.logoBox}>
        <Ionicons name="document-text-outline" size={44} color={splashBurgundy} />
      </View>
      <Text style={styles.marca}>Redação Nota Mil</Text>
      <Text style={styles.tagline}>THE ACADEMIC ATELIER</Text>

      <View style={styles.dots}>
        <View style={[styles.dot, styles.dotOn]} />
        <View style={styles.dot} />
        <View style={styles.dot} />
      </View>

      <View style={styles.barTrack}>
        <Animated.View style={[styles.barFill, { width: barW }]} />
      </View>
      <Text style={styles.status}>Preparando seu ambiente de escrita...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgPinkTint,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 28,
  },
  wmTop: {
    position: 'absolute',
    top: '6%',
    left: '-8%',
    opacity: 0.05,
  },
  wmBottom: {
    position: 'absolute',
    bottom: '10%',
    right: '-6%',
    opacity: 0.05,
  },
  logoBox: {
    width: 96,
    height: 96,
    borderRadius: 22,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 1,
    shadowRadius: 16,
    elevation: 6,
  },
  marca: {
    marginTop: 28,
    fontSize: 26,
    fontWeight: '800',
    color: splashBurgundy,
    textAlign: 'center',
    letterSpacing: -0.3,
  },
  tagline: {
    marginTop: 8,
    fontSize: 11,
    fontWeight: '600',
    color: colors.textMuted,
    letterSpacing: 3,
  },
  dots: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 48,
    alignItems: 'center',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.border,
  },
  dotOn: { backgroundColor: splashBurgundy },
  barTrack: {
    width: '72%',
    maxWidth: 280,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.borderLight,
    marginTop: 16,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 2,
    backgroundColor: splashBurgundy,
  },
  status: {
    marginTop: 14,
    fontSize: 12,
    color: colors.textMuted,
    textAlign: 'center',
    paddingHorizontal: 24,
  },
});

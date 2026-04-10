import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

/**
 * Comportamento quando o app está em primeiro plano.
 * No Android, shouldPlaySound false pode impedir o alerta na bandeja (comportamento da lib).
 */
export function configureNotificationHandler() {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: true,
    }),
  });
}

/** Canal obrigatório no Android 8+ para notificações aparecerem com prioridade. */
export async function ensureAndroidDefaultChannel() {
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'Avisos',
      importance: Notifications.AndroidImportance.HIGH,
      vibrationPattern: [0, 250, 250, 250],
      sound: 'default',
    });
  }
}

/** Pedir permissão ao utilizador (iOS e Android 13+). */
export async function requestNotificationPermissions(): Promise<boolean> {
  const { status: existing } = await Notifications.getPermissionsAsync();
  if (existing === 'granted') return true;
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

/** Inicialização a chamar uma vez no arranque da app (ex.: App.tsx). */
export async function initNotifications(): Promise<boolean> {
  configureNotificationHandler();
  await ensureAndroidDefaultChannel();
  return requestNotificationPermissions();
}

/** Notificação local de teste (aparece na bandeja após `seconds` segundos). */
export async function scheduleTestLocalNotification(seconds = 4): Promise<string | null> {
  const ok = await requestNotificationPermissions();
  if (!ok) return null;
  await ensureAndroidDefaultChannel();
  return Notifications.scheduleNotificationAsync({
    content: {
      title: 'Redação Nota Mil',
      body: 'Esta é uma notificação de teste no teu telemóvel.',
      data: { kind: 'test' },
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds,
      repeats: false,
    },
  });
}

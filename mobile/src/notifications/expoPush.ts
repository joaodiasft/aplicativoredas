import Constants from 'expo-constants';
import * as Notifications from 'expo-notifications';
import { ensureAndroidDefaultChannel, requestNotificationPermissions } from './notificationsSetup';

function resolveProjectId(): string | undefined {
  return (
    (Constants.expoConfig?.extra?.eas?.projectId as string | undefined) ||
    (Constants.easConfig?.projectId as string | undefined) ||
    undefined
  );
}

/** Token Expo Push (formato ExponentPushToken[...]) — precisa de `extra.eas.projectId` válido (EAS). */
export async function getExpoPushTokenForDevice(): Promise<string> {
  const projectId = resolveProjectId();
  if (!projectId) {
    throw new Error('MISSING_PROJECT_ID');
  }
  const granted = await requestNotificationPermissions();
  if (!granted) {
    throw new Error('PERMISSION_DENIED');
  }
  await ensureAndroidDefaultChannel();
  const { data } = await Notifications.getExpoPushTokenAsync({ projectId });
  return data;
}

export type ExpoPushSendResult = { ok: true } | { ok: false; message: string };

/** Envia uma notificação via serviço Expo (sem API key no cliente). */
export async function sendExpoPushToToken(
  expoPushToken: string,
  title: string,
  body: string,
  data?: Record<string, unknown>
): Promise<ExpoPushSendResult> {
  const res = await fetch('https://exp.host/--/api/v2/push/send', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      to: expoPushToken,
      title,
      body,
      data: data ?? {},
      sound: 'default',
      priority: 'high',
      channelId: 'default',
    }),
  });

  let json: {
    data?: { status?: string; message?: string; id?: string } | Array<{ status?: string; message?: string }>;
    errors?: Array<{ message?: string }>;
  } = {};
  try {
    json = await res.json();
  } catch {
    /* ignore */
  }

  if (!res.ok) {
    const errMsg = json.errors?.[0]?.message ?? `HTTP ${res.status}`;
    return { ok: false, message: errMsg };
  }

  const ticket = Array.isArray(json.data) ? json.data[0] : json.data;
  if (ticket && typeof ticket === 'object' && ticket.status === 'error') {
    return { ok: false, message: ticket.message ?? 'Erro no ticket Expo' };
  }

  return { ok: true };
}

/** Obtém o token deste dispositivo e envia uma notificação push de teste para si próprio. */
export async function sendTestPushToThisDevice(): Promise<ExpoPushSendResult> {
  try {
    const token = await getExpoPushTokenForDevice();
    return sendExpoPushToToken(
      token,
      'Redação Nota Mil',
      'Push de teste — enviada pela API Expo.',
      { kind: 'expo-push-test' }
    );
  } catch (e) {
    const code = e instanceof Error ? e.message : String(e);
    if (code === 'MISSING_PROJECT_ID') {
      return {
        ok: false,
        message:
          'Falta o Project ID do Expo. Na pasta mobile: npx expo login && npx eas init (ou defina EXPO_PUBLIC_EAS_PROJECT_ID no .env).',
      };
    }
    if (code === 'PERMISSION_DENIED') {
      return { ok: false, message: 'Permissão de notificações negada.' };
    }
    return { ok: false, message: code };
  }
}

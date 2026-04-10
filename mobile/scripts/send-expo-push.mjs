#!/usr/bin/env node
/**
 * Envia uma notificação de teste via Expo Push API.
 * Uso: node scripts/send-expo-push.mjs "ExponentPushToken[xxxx]"
 *
 * O token aparece nos logs da app após tocar em "Obter token push" (dev) ou no Metro.
 */

const token = process.argv[2];
if (!token || token.length < 10) {
  console.error('Uso: node scripts/send-expo-push.mjs "ExponentPushToken[...]"');
  process.exit(1);
}

const body = {
  to: token,
  title: 'Redação Nota Mil',
  body: 'Teste enviado pelo script scripts/send-expo-push.mjs',
  data: { kind: 'cli-test' },
  sound: 'default',
  priority: 'high',
  channelId: 'default',
};

const res = await fetch('https://exp.host/--/api/v2/push/send', {
  method: 'POST',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(body),
});

const json = await res.json().catch(() => ({}));
console.log(res.status, JSON.stringify(json, null, 2));
process.exit(res.ok ? 0 : 1);

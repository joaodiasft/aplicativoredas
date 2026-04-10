/**
 * Estende app.json com projectId do EAS (push Expo).
 * 1) `npx expo login` + `npx eas init` (adiciona extra.eas.projectId ao app.json), ou
 * 2) ficheiro .env na pasta mobile: EXPO_PUBLIC_EAS_PROJECT_ID=uuid-do-expo.dev
 */
module.exports = ({ config }) => ({
  ...config,
  extra: {
    ...(config.extra || {}),
    eas: {
      ...(config.extra?.eas || {}),
      projectId:
        process.env.EXPO_PUBLIC_EAS_PROJECT_ID || config.extra?.eas?.projectId,
    },
  },
});

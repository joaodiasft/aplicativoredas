import { navigationRef } from './navigationRef';

/** Encerra sessão e volta ao ecrã de login */
export function logoutToLogin(signOut: () => void) {
  signOut();
  if (navigationRef.isReady()) {
    navigationRef.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  }
}

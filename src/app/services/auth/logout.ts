import PeerlyAsyncStore from '../../Peerly/services/peerlyAsyncStorage';
import AsyncStore from '../asyncStorage';
import {sendLogoutRequest} from '../api/logout';
import {googleSignOut} from './google.auth';

const LOGOUT_REQUEST_TIMEOUT_MS = 2500;

export const logoutIntranet = async () => {
  try {
    await Promise.race([
      sendLogoutRequest(),
      new Promise<void>(resolve =>
        setTimeout(resolve, LOGOUT_REQUEST_TIMEOUT_MS),
      ),
    ]);
  } catch {
    // Continue local logout even if the server request fails.
  } finally {
    await googleSignOut();
    await AsyncStore.removeItem(AsyncStore.AUTH_TOKEN_KEY);
    await AsyncStore.removeItem(AsyncStore.USER_DATA);
    await PeerlyAsyncStore.removeItem(PeerlyAsyncStore.PEERLY_AUTH_TOKEN_KEY);
  }
};

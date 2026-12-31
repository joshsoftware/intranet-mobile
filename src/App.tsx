import 'react-native-gesture-handler';

import React, {useState, useEffect} from 'react';
import {StatusBar} from 'react-native';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {
  initialWindowMetrics,
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import Toast from './app/components/toast';
import {ModalPortalOutlet, ModalPortalProvider} from './app/components/modal/ModalPortal';

import {Interceptor} from './app/services/api';
import RootNavigator from './app/navigation/RootNavigator';
import UserContext, {UserContextData} from './app/context/user.context';

import colors from './app/constant/colors';
import VersionContext from './app/context/version.context';
import {CheckVersionResponse} from 'react-native-check-version';

import messaging from '@react-native-firebase/messaging';
import notifee, {EventType} from '@notifee/react-native';
import ErrorBoundary from './app/components/ErrorBoundary';
import {
  handlePeerlyNotificationOpen,
  handleRemoteMessageOpen,
  normalizeNotificationData,
} from './app/Peerly/services/firebase/notificationNavigation';

const queryClient = new QueryClient();
const DEFAULT_CHANNEL_ID = 'josh_notifications';

const App = () => {
  const userContextValue = useState<UserContextData | null>(null);
  const versionContextValue = useState<CheckVersionResponse | null>(null);

  useEffect(() => {
    async function requestUserPermission() {
      await messaging().requestPermission();
      await notifee.requestPermission();
    }

    async function onDisplayNotification(remoteMessage: any) {
      const title = String(
        remoteMessage.notification?.title ??
          remoteMessage.data?.title ??
          '',
      ).trim();
      const body = String(
        remoteMessage.notification?.body ??
          remoteMessage.data?.body ??
          remoteMessage.data?.message ??
          '',
      ).trim();

      // No user-visible content — do not post a tray notification
      if (!title && !body) {
        return;
      }

      const channelId = await notifee.createChannel({
        id: DEFAULT_CHANNEL_ID,
        name: 'Default Channel',
      });

      await notifee.displayNotification({
        title: title || body,
        body: title ? body : '',
        data: normalizeNotificationData(remoteMessage.data),
        android: {
          channelId,
          smallIcon: 'ic_stat_josh',
          largeIcon: 'ic_josh_logo',
          pressAction: {
            id: 'default',
          },
        },
      });
    }

    requestUserPermission();

    const unsubscribeForeground = messaging().onMessage(async remoteMessage => {
      onDisplayNotification(remoteMessage);
    });

    const unsubscribeOpened = messaging().onNotificationOpenedApp(
      remoteMessage => {
        handleRemoteMessageOpen(remoteMessage);
      },
    );

    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        handleRemoteMessageOpen(remoteMessage);
      });

    // Cold start from a Notifee-displayed notification (foreground-created trays).
    notifee.getInitialNotification().then(initialNotification => {
      if (initialNotification?.notification) {
        handlePeerlyNotificationOpen(
          normalizeNotificationData(
            initialNotification.notification.data as any,
          ),
        );
      }
    });

    const unsubscribeNotifee = notifee.onForegroundEvent(({type, detail}) => {
      if (type === EventType.PRESS) {
        handlePeerlyNotificationOpen(
          normalizeNotificationData(detail.notification?.data as any),
        );
      }
    });

    return () => {
      unsubscribeForeground();
      unsubscribeOpened();
      unsubscribeNotifee();
    };
  }, []);

  return (
    <ErrorBoundary>
      <GestureHandlerRootView style={{flex: 1}}>
        <SafeAreaProvider initialMetrics={initialWindowMetrics}>
          <VersionContext.Provider value={versionContextValue}>
            <UserContext.Provider value={userContextValue}>
              <Interceptor>
                <QueryClientProvider client={queryClient}>
                  <ModalPortalProvider>
                    <StatusBar
                      backgroundColor={colors.PRIMARY}
                      barStyle="light-content"
                    />
                    <RootNavigator />
                    <ModalPortalOutlet />
                  </ModalPortalProvider>
                </QueryClientProvider>
              </Interceptor>
            </UserContext.Provider>
          </VersionContext.Provider>
          <Toast />
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </ErrorBoundary>
  );
};

export default App;

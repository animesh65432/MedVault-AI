import AppSplash from "@/components/AppSplash";
import ErrorBoundary from "@/components/ErrorBoundary";
import { toastConfig } from "@/components/toastConfig";
import { AlarmContext, AlarmProvider } from "@/context/Alarm";
import { AttachmentDocumentsIdsProvider } from "@/context/AttachmentDocumentsIds";
import { ChatRoomProvider } from "@/context/ChatRoom";
import { NetworkProvider } from "@/context/Netwrok";
import { OnboardingContext, OnboardingProvider } from "@/context/Onboarding";
import { RecentSearchProvider } from "@/context/RecentSearch";
import SelectedDocumentsProvider from "@/context/SelectedDocuments";
import { UserContext, UserProvider } from "@/context/User";
import { migrateDbIfNeeded } from "@/db/database";
import { registerForNotifications } from "@/utils/notifications";
import { useFonts } from "expo-font";
import * as Notifications from 'expo-notifications';
import { Stack, useRouter } from "expo-router";
import * as SplashScreen from 'expo-splash-screen';
import { SQLiteProvider } from "expo-sqlite";
import { StatusBar } from 'expo-status-bar';
import { ComponentType, useCallback, useContext, useEffect, useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { PaperProvider } from 'react-native-paper';
import 'react-native-reanimated';
import Toast from "react-native-toast-message";

const TypedAppSplash = AppSplash as ComponentType<{
  ready: boolean;
  onFinish: () => void;
}>;


Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export const unstable_settings = {
  anchor: '(tabs)',
};

SplashScreen.preventAutoHideAsync();

function SplashOverlay() {
  const { isHydrated: onboardingHydrated } = useContext(OnboardingContext);
  const { isHydrated: userNameHydrated } = useContext(UserContext);
  const [done, setDone] = useState(false);
  const handleFinish = useCallback(() => setDone(true), []);

  if (done) return null;

  return (
    <TypedAppSplash
      ready={onboardingHydrated && userNameHydrated}
      onFinish={handleFinish}
    />
  );
}

function RootLayoutContent() {
  const router = useRouter();
  const { userName, isHydrated: userNameHydrated, ProfileOnboardingComplete } = useContext(UserContext);
  const { OnChangeIsAlarmActive } = useContext(AlarmContext);
  const { IsonboardingComplete, isHydrated: onboardingHydrated } = useContext(OnboardingContext);

  async function CheckNotifications() {
    try {
      const permissionGranted = await registerForNotifications();
      OnChangeIsAlarmActive(permissionGranted)
    } catch (error) {
      console.error('Error registering for notifications:', error);
    }
  }

  useEffect(() => {
    if (IsonboardingComplete && userName.length > 0) {
      CheckNotifications();
    }
  }, [IsonboardingComplete, userName]);


  useEffect(() => {
    Notifications.getLastNotificationResponseAsync().then((response) => {
      const data = response?.notification.request.content.data;
      if (data?.reminderId) {
        router.push(`/AlertDetails/${data.reminderId}`);
      }
    });

    const subscription = Notifications.addNotificationResponseReceivedListener(
      (response) => {
        const data = response.notification.request.content.data;
        if (data?.reminderId) {
          router.push(`/AlertDetails/${data.reminderId}`);
        }
      }
    );

    return () => subscription.remove();
  }, [router]);

  useEffect(() => {
    if (onboardingHydrated && !IsonboardingComplete) {
      router.replace("/Onboarding");
    }
    else if (onboardingHydrated && IsonboardingComplete && !ProfileOnboardingComplete) {
      router.replace("/Onboarding/profile");
    }
  }, [onboardingHydrated, IsonboardingComplete]);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PaperProvider>
        <Stack
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen
            name="RecordModel"
            options={{
              presentation: 'transparentModal',
              animation: 'fade',
              headerShown: false,
              contentStyle: {
                backgroundColor: 'transparent',
              },
            }}
          />
          <Stack.Screen
            name="UploadModal"
            options={{
              presentation: 'transparentModal',
              animation: 'fade',
              headerShown: false,
              contentStyle: {
                backgroundColor: 'transparent',
              },
            }}
          />
          <Stack.Screen
            name="Chat"
            options={{
              presentation: 'modal',
              animation: 'slide_from_bottom',
              headerShown: false,
              gestureEnabled: true,
            }}
          />
          <Stack.Screen
            name="SearchDocuments"
            options={{
              presentation: 'modal',
              animation: "fade_from_bottom",
              headerShown: false,
              gestureEnabled: true,
            }}
          />
          <Stack.Screen
            name="CreateRecord"
            options={{
              presentation: 'modal',
              animation: "slide_from_right",
              headerShown: false,
              gestureEnabled: true,
            }}
          />
          <Stack.Screen
            name="AddDocuments"
            options={{
              presentation: 'modal',
              animation: "slide_from_right",
              headerShown: false,
              gestureEnabled: true,
            }}
          />
          <Stack.Screen
            name="Attachment"
            options={{
              presentation: 'modal',
              animation: 'slide_from_bottom',
              headerShown: false,
              gestureEnabled: true,
            }}
          />
          <Stack.Screen
            name="RecordDetails"
            options={{
              presentation: 'modal',
              animation: "slide_from_right",
              headerShown: false,
              gestureEnabled: true,
            }}
          />
          <Stack.Screen
            name="Profile"
            options={{
              presentation: 'modal',
              animation: "slide_from_right",
              headerShown: false,
              gestureEnabled: true,
            }}
          />
          <Stack.Screen
            name="Onboarding"
            options={{ animation: 'fade' }}
          />
        </Stack>
      </PaperProvider>
    </GestureHandlerRootView>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    'Aeonik-Thin': require('../assets/fonts/aeonik/Aeonik-Thin.ttf'),
    'Aeonik-Light': require('../assets/fonts/aeonik/Aeonik-Light.ttf'),
    'Aeonik-Regular': require('../assets/fonts/aeonik/Aeonik-Regular.ttf'),
    'Aeonik-Medium': require('../assets/fonts/aeonik/Aeonik-Medium.ttf'),
    'Aeonik-Bold': require('../assets/fonts/aeonik/Aeonik-Bold.ttf'),
    'Aeonik-Black': require('../assets/fonts/aeonik/Aeonik-Black.ttf'),
  });


  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync().catch(() => { })
  }, [loaded, error])

  return (
    <ErrorBoundary>
      <SQLiteProvider
        databaseName="my-database.db"
        onInit={migrateDbIfNeeded}
      >
        <KeyboardProvider>
          <NetworkProvider>
            <RecentSearchProvider>
              <OnboardingProvider>
                <SelectedDocumentsProvider>
                  <AlarmProvider>
                    <UserProvider>
                      <AttachmentDocumentsIdsProvider>
                        <ChatRoomProvider>
                          <RootLayoutContent />
                          <SplashOverlay />
                          <Toast
                            config={toastConfig}
                          />
                          <StatusBar style="auto" />
                        </ChatRoomProvider>
                      </AttachmentDocumentsIdsProvider>
                    </UserProvider>
                  </AlarmProvider>
                </SelectedDocumentsProvider>
              </OnboardingProvider>
            </RecentSearchProvider>
          </NetworkProvider>
        </KeyboardProvider>
      </SQLiteProvider>
    </ErrorBoundary>
  );
}
import { scale } from '@/utils/scale';
import { vScale } from '@/utils/vScale';
import { Ionicons } from '@expo/vector-icons';
import { Tabs, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { JellyTabBar } from 'react-native-jelly-tabs';

export const COLORS = {
  background: '#23423B',
  border: '#2D534A',
  active: '#EEF6A2',
  inactive: '#6E827B',
  uploadBg: '#EEF6A2',
  uploadIcon: '#23423B',
};

const BUTTON_SIZE = vScale(60);


function TabIcon({
  focused,
  iconName,
}: {
  focused: boolean;
  iconName: keyof typeof Ionicons.glyphMap;
}) {
  return (
    <View style={[styles.tabIconWrap, focused && styles.focusedTabIconWrap]}>
      <Ionicons
        name={iconName}
        size={scale(28)}
        color={focused ? COLORS.active : COLORS.inactive}
      />
    </View>
  );
}

function UploadIcon() {
  return (
    <View style={styles.uploadButton}>
      <Ionicons name="add" size={scale(30)} color={COLORS.uploadIcon} />
    </View>
  );
}

export default function TabLayout() {
  const router = useRouter();

  return (
    <Tabs
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <JellyTabBar
        {...props}
        floating
        colors={{
          surface: COLORS.background,
          selectedSurface: COLORS.border,
          activeContent: COLORS.active,
          inactiveContent: COLORS.inactive,
        }}
        maxWidth={scale(300)}
      />}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: '',
          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              iconName={focused ? 'home' : 'home-outline'}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="Upload"
        options={{
          title: '',
          tabBarIcon: () => <UploadIcon />,
        }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            router.push('/UploadModal');
          },
        }}
      />

      <Tabs.Screen
        name="Documents"
        options={{
          title: '',
          tabBarIcon: ({ focused }) => (
            <TabIcon
              focused={focused}
              iconName={focused ? 'folder' : 'folder-outline'}
            />
          ),
        }}
      />

      <Tabs.Screen name="Alerts" options={{ href: null }} />
      <Tabs.Screen name="Profile" options={{ href: null }} />
      <Tabs.Screen name="Medicines" options={{ href: null }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  uploadButton: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    backgroundColor: COLORS.uploadBg,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#EEF6A2',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
  tabIconWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  focusedTabIconWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: scale(6),
    width: '100%',
  },
  tabBarContainer: {
    backgroundColor: COLORS.background,
    borderTopColor: COLORS.border,
    borderTopWidth: 1,
  },
});
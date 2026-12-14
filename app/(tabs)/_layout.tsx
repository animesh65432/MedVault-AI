import { scale } from '@/utils/scale';
import { vScale } from '@/utils/vScale';
import { Ionicons } from '@expo/vector-icons';
import { Tabs, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { JellyTabBar } from 'react-native-jelly-tabs';

export const COLORS = {
  background: '#23423B',
  border: '#2D534A',
  active: '#EEF6A2',
  inactive: '#6E827B',
  uploadBg: '#EEF6A2',
  uploadIcon: '#23423B',
};

const UPLOAD_BUTTON_SIZE = vScale(60);

type IconName = keyof typeof Ionicons.glyphMap;

type TabItemProps = {
  focused: boolean;
  label: string;
  icon: IconName;
  iconFocused: IconName;
};

// Icon only when idle, icon + label side by side when focused.
function TabItem({ focused, label, icon, iconFocused }: TabItemProps) {
  return (
    <View style={styles.tabItem}>
      <Ionicons
        name={focused ? iconFocused : icon}
        size={scale(26)}
        color={focused ? COLORS.active : COLORS.inactive}
      />
      {focused && (
        <Text style={styles.tabLabel} numberOfLines={1}>
          {label}
        </Text>
      )}
    </View>
  );
}

function UploadButton() {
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
      tabBar={(props) => (
        <JellyTabBar
          {...props}
          floating
          colors={{
            surface: COLORS.background,
            selectedSurface: COLORS.border,
            activeContent: COLORS.active,
            inactiveContent: COLORS.inactive,
          }}
          maxWidth={scale(330)}
        />
      )}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: '',
          tabBarIcon: ({ focused }) => (
            <TabItem
              focused={focused}
              label="Home"
              icon="home-outline"
              iconFocused="home"
            />
          ),
        }}
      />

      <Tabs.Screen
        name="Upload"
        options={{
          title: '',
          tabBarIcon: () => <UploadButton />,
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
            <TabItem
              focused={focused}
              label="Documents"
              icon="folder-outline"
              iconFocused="folder"
            />
          ),
        }}
      />

      <Tabs.Screen
        name="DoctorBrief"
        options={
          {
            href: null
          }
        }
      />
      <Tabs.Screen name="Alerts" options={{ href: null }} />
      <Tabs.Screen name="Profile" options={{ href: null }} />
      <Tabs.Screen name="Medicines" options={{ href: null }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: scale(6),
  },
  tabLabel: {
    color: COLORS.active,
    fontSize: scale(13),
    fontWeight: '600',
  },
  uploadButton: {
    width: UPLOAD_BUTTON_SIZE,
    height: UPLOAD_BUTTON_SIZE,
    borderRadius: UPLOAD_BUTTON_SIZE / 2,
    backgroundColor: COLORS.uploadBg,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.uploadBg,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
});
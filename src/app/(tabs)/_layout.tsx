import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Tabs } from 'expo-router/tabs';
import type { ComponentProps } from 'react';
import { View, type ColorValue } from 'react-native';
import { IconButton } from '@/components/ui';
import { useT } from '@/i18n';
import { shareApp } from '@/services/share';
import { fonts, radius, usePalette, type Palette } from '@/theme';

type Glyph = { set: 'ion'; on: ComponentProps<typeof Ionicons>['name']; off: ComponentProps<typeof Ionicons>['name'] } | {
  set: 'mci';
  on: ComponentProps<typeof MaterialCommunityIcons>['name'];
  off: ComponentProps<typeof MaterialCommunityIcons>['name'];
};

/** Filled glyph on a soft pill when selected, outline otherwise: the current tab reads at a glance. */
function TabIcon({ glyph, focused, color, p }: { glyph: Glyph; focused: boolean; color: string; p: Palette }) {
  const size = 22;
  return (
    <View
      style={{
        width: 56,
        height: 30,
        borderRadius: radius.pill,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: focused ? p.accentSoft : 'transparent',
      }}
    >
      {glyph.set === 'ion' ? (
        <Ionicons name={focused ? glyph.on : glyph.off} size={size} color={color} />
      ) : (
        <MaterialCommunityIcons name={focused ? glyph.on : glyph.off} size={size} color={color} />
      )}
    </View>
  );
}

const glyphs: Record<string, Glyph> = {
  index: { set: 'mci', on: 'temple-hindu', off: 'temple-hindu-outline' },
  library: { set: 'mci', on: 'book-open-page-variant', off: 'book-open-page-variant-outline' },
  jap: { set: 'mci', on: 'hands-pray', off: 'hands-pray' },
  learn: { set: 'ion', on: 'school', off: 'school-outline' },
  settings: { set: 'ion', on: 'settings', off: 'settings-outline' },
};

export default function TabsLayout() {
  const p = usePalette();
  const { t, lang } = useT();
  const icon = (name: string) =>
    function TabBarIcon({ focused, color }: { focused: boolean; color: ColorValue }) {
      return <TabIcon glyph={glyphs[name]!} focused={focused} color={color as string} p={p} />;
    };

  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: p.chrome },
        headerTitleStyle: { fontFamily: fonts.ui.bold, color: p.text, fontSize: 16 },
        headerTintColor: p.accent,
        headerShadowVisible: false,
        headerRight: () => <IconButton icon="share-social-outline" color={p.accent} label={t('shareApp')} onPress={() => shareApp(lang)} />,
        tabBarActiveTintColor: p.accent,
        tabBarInactiveTintColor: p.tabInactive,
        tabBarStyle: { backgroundColor: p.chrome, borderTopColor: p.chromeBorder, borderTopWidth: 2, minHeight: 64, paddingTop: 4 },
        tabBarLabelStyle: { fontFamily: fonts.ui.bold, fontSize: 11 },
        sceneStyle: { backgroundColor: p.background },
      }}
    >
      <Tabs.Screen name="index" options={{ title: t('tabHome'), headerShown: false, tabBarIcon: icon('index') }} />
      <Tabs.Screen name="library" options={{ title: t('tabLibrary'), tabBarIcon: icon('library') }} />
      <Tabs.Screen name="jap" options={{ title: t('tabJap'), headerTitle: t('japTitle'), tabBarIcon: icon('jap') }} />
      <Tabs.Screen name="learn" options={{ title: t('tabLearn'), headerTitle: t('learnTitle'), tabBarIcon: icon('learn') }} />
      <Tabs.Screen name="settings" options={{ title: t('tabSettings'), tabBarIcon: icon('settings') }} />
    </Tabs>
  );
}

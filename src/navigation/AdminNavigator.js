import { useState } from 'react';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import GradientBackground from '../components/common/GradientBackground';
import GymOwnersScreen from '../screens/Admin/GymOwnersScreen';
import ExercisesScreen from '../screens/Admin/ExercisesScreen';
import { useAuth } from '../hooks/useAuth';
import { theme } from '../constants/theme';

const NAV_ITEMS = [
  { key: 'gymOwners', label: 'Gym Owners', icon: 'people-outline' },
  { key: 'exercises', label: 'Exercises', icon: 'barbell-outline' },
];

const SCREENS = {
  gymOwners: GymOwnersScreen,
  exercises: ExercisesScreen,
};

const WIDE_BREAKPOINT = 768;
const SIDEBAR_WIDTH = 220;

export default function AdminNavigator() {
  const { width } = useWindowDimensions();
  const isWide = width >= WIDE_BREAKPOINT;
  const { logout } = useAuth();
  const [activeKey, setActiveKey] = useState('gymOwners');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  function selectItem(key) {
    setActiveKey(key);
    setIsDrawerOpen(false);
  }

  const ActiveScreen = SCREENS[activeKey];
  const activeLabel = NAV_ITEMS.find((item) => item.key === activeKey)?.label;

  function renderSidebar() {
    return (
      <View style={styles.sidebarInner}>
        <Text style={styles.sidebarBrand}>ADMIN</Text>

        {NAV_ITEMS.map((item) => (
          <Pressable
            key={item.key}
            onPress={() => selectItem(item.key)}
            style={[styles.navItem, activeKey === item.key && styles.navItemActive]}
          >
            <Ionicons
              name={item.icon}
              size={18}
              color={activeKey === item.key ? theme.colors.background : theme.colors.textMuted}
            />
            <Text style={[styles.navLabel, activeKey === item.key && styles.navLabelActive]}>
              {item.label}
            </Text>
          </Pressable>
        ))}

        <View style={styles.sidebarFooter}>
          <Pressable onPress={logout} style={styles.navItem}>
            <Ionicons name="log-out-outline" size={18} color={theme.colors.textMuted} />
            <Text style={styles.navLabel}>Log Out</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <GradientBackground>
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <View style={styles.root}>
          {isWide ? <View style={styles.sidebarPermanent}>{renderSidebar()}</View> : null}

          <View style={styles.content}>
            {!isWide ? (
              <View style={styles.mobileHeader}>
                <Pressable onPress={() => setIsDrawerOpen(true)} hitSlop={8}>
                  <Ionicons name="menu-outline" size={26} color={theme.colors.text} />
                </Pressable>
                <Text style={styles.mobileHeaderTitle}>{activeLabel}</Text>
                <View style={styles.mobileHeaderSpacer} />
              </View>
            ) : null}

            <View style={styles.screenArea}>
              <ActiveScreen />
            </View>
          </View>

          {!isWide && isDrawerOpen ? (
            <>
              <Pressable style={styles.backdrop} onPress={() => setIsDrawerOpen(false)} />
              <View style={styles.sidebarOverlay}>{renderSidebar()}</View>
            </>
          ) : null}
        </View>
      </SafeAreaView>
    </GradientBackground>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  root: {
    flex: 1,
    flexDirection: 'row',
  },
  sidebarPermanent: {
    width: SIDEBAR_WIDTH,
    borderRightWidth: 1,
    borderRightColor: theme.colors.border,
  },
  sidebarOverlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    width: SIDEBAR_WIDTH,
    backgroundColor: theme.colors.backgroundAlt,
    borderRightWidth: 1,
    borderRightColor: theme.colors.border,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  sidebarInner: {
    flex: 1,
    padding: theme.spacing.md,
  },
  sidebarBrand: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.primary,
    ...theme.eyebrow,
    marginBottom: theme.spacing.lg,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.sm,
    borderRadius: theme.radius.md,
    marginBottom: theme.spacing.xs,
  },
  navItemActive: {
    backgroundColor: theme.colors.primary,
  },
  navLabel: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textMuted,
    fontWeight: '600',
  },
  navLabelActive: {
    color: theme.colors.background,
    fontWeight: '800',
  },
  sidebarFooter: {
    marginTop: 'auto',
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: theme.spacing.md,
  },
  content: {
    flex: 1,
  },
  mobileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  mobileHeaderTitle: {
    fontSize: theme.fontSize.md,
    color: theme.colors.text,
    fontWeight: '800',
  },
  mobileHeaderSpacer: {
    width: 26,
  },
  screenArea: {
    flex: 1,
    padding: theme.spacing.md,
  },
});

import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../../constants/theme';

export default function GradientBackground({ children }) {
  return (
    <View style={styles.root}>
      <LinearGradient
        colors={[theme.colors.backgroundAlt, theme.colors.background, '#000000']}
        style={StyleSheet.absoluteFill}
      />
      <View style={[styles.glow, styles.glowTop]} />
      <View style={[styles.glow, styles.glowBottom]} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  glow: {
    position: 'absolute',
    width: 320,
    height: 320,
    borderRadius: 320,
    backgroundColor: theme.colors.glow,
  },
  glowTop: {
    top: -120,
    right: -100,
  },
  glowBottom: {
    bottom: -140,
    left: -120,
  },
});

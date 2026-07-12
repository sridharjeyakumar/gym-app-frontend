import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../constants/theme';

export default function BrandHeader({ tagline, align = 'left' }) {
  return (
    <View style={[styles.wrapper, align === 'center' && styles.centered]}>
      <View style={styles.row}>
        <Ionicons name="flash" size={18} color={theme.colors.primary} />
        <Text style={[styles.title, align === 'center' && styles.centerText]}>
          Kinetic Performance Elite
        </Text>
      </View>
      {tagline ? (
        <Text style={[styles.tagline, align === 'center' && styles.centerText]}>{tagline}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: theme.spacing.lg,
  },
  centered: {
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  title: {
    color: theme.colors.primary,
    fontSize: theme.fontSize.md,
    ...theme.heading,
  },
  tagline: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSize.sm,
    marginTop: theme.spacing.xs,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  centerText: {
    textAlign: 'center',
  },
});

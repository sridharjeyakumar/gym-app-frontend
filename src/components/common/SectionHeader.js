import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../../constants/theme';

export default function SectionHeader({ icon, title }) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <Ionicons name={icon} size={14} color={theme.colors.primary} />
        <Text style={styles.title}>{title}</Text>
      </View>
      <View style={styles.rule} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  title: {
    color: theme.colors.text,
    fontSize: theme.fontSize.sm + 1,
    fontWeight: '800',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
  },
  rule: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginTop: theme.spacing.xs,
  },
});

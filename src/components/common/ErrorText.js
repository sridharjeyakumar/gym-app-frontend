import { StyleSheet, Text } from 'react-native';
import { theme } from '../../constants/theme';

export default function ErrorText({ children }) {
  if (!children) return null;
  return <Text style={styles.text}>{children}</Text>;
}

const styles = StyleSheet.create({
  text: {
    color: theme.colors.error,
    fontSize: theme.fontSize.sm,
    textAlign: 'center',
    marginBottom: theme.spacing.md,
  },
});

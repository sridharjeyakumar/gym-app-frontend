import { StyleSheet, Text, View } from 'react-native';
import Screen from '../../components/common/Screen';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { useAuth } from '../../hooks/useAuth';
import { theme } from '../../constants/theme';

export default function HomeScreen() {
  const { user, logout } = useAuth();

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Welcome{user?.username ? `, ${user.username}` : ''}</Text>
        <Text style={styles.subtitle}>You're logged in. This is a placeholder Home screen.</Text>
      </View>

      <Card style={styles.card}>
        <Text style={styles.cardText}>
          Workouts, Membership, and Profile screens will live here once the backend routes for
          those resources are ready.
        </Text>
      </Card>

      <View style={styles.footer}>
        <Button title="Log Out" variant="secondary" onPress={logout} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: theme.spacing.lg,
  },
  title: {
    fontSize: theme.fontSize.xl,
    fontWeight: '700',
    color: theme.colors.text,
  },
  subtitle: {
    fontSize: theme.fontSize.md,
    color: theme.colors.textMuted,
    marginTop: theme.spacing.xs,
  },
  card: {
    marginBottom: theme.spacing.lg,
  },
  cardText: {
    fontSize: theme.fontSize.md,
    color: theme.colors.text,
  },
  footer: {
    marginTop: 'auto',
  },
});

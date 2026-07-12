import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Screen from '../../components/common/Screen';
import Card from '../../components/common/Card';
import BrandHeader from '../../components/common/BrandHeader';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import ErrorText from '../../components/common/ErrorText';
import { useAuth } from '../../hooks/useAuth';
import { isNonEmpty, isValidPassword, getApiErrorMessage } from '../../utils/validators';
import { theme } from '../../constants/theme';

export default function LoginScreen({ navigation }) {
  const { login } = useAuth();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [latencyMs, setLatencyMs] = useState(null);

  async function handleLogin() {
    if (!isNonEmpty(identifier)) {
      setError('Enter your email, username, or mobile number.');
      return;
    }
    if (!isValidPassword(password)) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setError('');
    setIsSubmitting(true);
    const startedAt = Date.now();
    try {
      await login({ identifier, password });
      setLatencyMs(Date.now() - startedAt);
    } catch (err) {
      setLatencyMs(Date.now() - startedAt);
      setError(getApiErrorMessage(err, 'Unable to log in. Check your credentials.'));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Screen>
      <BrandHeader tagline="Elite Training Systems" align="center" />

      <Card>
        <Text style={styles.title}>Access Portal</Text>
        <Text style={styles.subtitle}>Initialize your performance session.</Text>
        <View style={styles.rule} />

        <ErrorText>{error}</ErrorText>

        <Input
          label="Athlete Identifier"
          icon="person-outline"
          value={identifier}
          onChangeText={setIdentifier}
          placeholder="email@kinetic.elite"
          autoCapitalize="none"
        />
        <Input
          label="Security Key"
          icon="lock-closed-outline"
          value={password}
          onChangeText={setPassword}
          placeholder="••••••••••"
          secureTextEntry
        />

        <Button title="Login" icon="flash" onPress={handleLogin} loading={isSubmitting} />

        <View style={styles.footerRow}>
          <Text style={styles.footerText}>New operative? </Text>
          <Text style={styles.footerLink} onPress={() => navigation.navigate('Signup')}>
            Sign Up Now
          </Text>
        </View>
      </Card>

      <View style={styles.statusRow}>
        <View>
          <Text style={styles.statusLabel}>System Status</Text>
          <Text style={styles.statusValue}>{error ? 'Error' : 'Optimized'}</Text>
        </View>
        <View>
          <Text style={styles.statusLabel}>Latency</Text>
          <Text style={styles.statusValue}>{latencyMs !== null ? `${latencyMs}ms` : '--'}</Text>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    color: theme.colors.text,
    fontSize: theme.fontSize.xl,
    ...theme.heading,
  },
  subtitle: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSize.sm + 1,
    marginTop: theme.spacing.xs,
  },
  rule: {
    height: 1,
    backgroundColor: theme.colors.border,
    marginVertical: theme.spacing.md,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: theme.spacing.md,
  },
  footerText: {
    color: theme.colors.textMuted,
    fontSize: theme.fontSize.sm + 1,
  },
  footerLink: {
    color: theme.colors.primary,
    fontSize: theme.fontSize.sm + 1,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: theme.spacing.xl,
    paddingHorizontal: theme.spacing.sm,
  },
  statusLabel: {
    color: theme.colors.textMuted,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  statusValue: {
    color: theme.colors.primary,
    fontSize: theme.fontSize.sm + 1,
    fontWeight: '800',
    marginTop: 2,
  },
});
